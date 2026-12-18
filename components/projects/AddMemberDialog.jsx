"use client";

// 1. external libraries
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { UserPlus } from "lucide-react";

// 2. components
import Avatar from "@/components/ui/Avatar";
import Button from "@/components/ui/Button";
import EmptyState from "@/components/ui/EmptyState";
import Modal from "@/components/ui/Modal";
import SearchInput from "@/components/ui/SearchInput";
import Select from "@/components/ui/Select";

// 4. store
import { toast } from "@/store/uiStore";

// 5. services
import { addProjectMember } from "@/services/projectService";
import { getUsers } from "@/services/userService";

// 6. utils
import { messageFor } from "@/utils/errors";

// 7. constants
import { queryKeys } from "@/constants/queryKeys";

export default function AddMemberDialog({
  open,
  onClose,
  projectId,
  existingMemberIds = [],
}) {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [selectedUserId, setSelectedUserId] = useState("");
  const [role, setRole] = useState("member");

  const usersQuery = useQuery({
    queryKey: queryKeys.users({ status: "active", limit: 100 }),
    queryFn: () => getUsers({ status: "active", limit: 100 }),
    enabled: open,
  });

  const candidates = useMemo(() => {
    const existingSet = new Set(existingMemberIds);
    const list = (usersQuery.data?.items || []).filter((u) => !existingSet.has(u._id));
    if (!search.trim()) return list;
    const q = search.trim().toLowerCase();
    return list.filter(
      (u) =>
        u.name?.toLowerCase().includes(q) || u.email?.toLowerCase().includes(q)
    );
  }, [usersQuery.data, existingMemberIds, search]);

  const mutation = useMutation({
    mutationFn: () => addProjectMember(projectId, { userId: selectedUserId, role }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.projectMembers(projectId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.project(projectId) });
      queryClient.invalidateQueries({ queryKey: queryKeys.me });
      toast.success("Member added to project");
      setSelectedUserId("");
      setRole("member");
      setSearch("");
      onClose?.();
    },
    onError: (error) => {
      toast.error(messageFor(error));
    },
  });

  return (
    <Modal
      open={open}
      onClose={mutation.isPending ? undefined : onClose}
      title="Add project member"
      description="Add an active company employee to this project."
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={mutation.isPending}>
            Cancel
          </Button>
          <Button
            disabled={!selectedUserId}
            loading={mutation.isPending}
            loadingText="Adding..."
            onClick={() => mutation.mutate()}
          >
            Add member
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder="Filter employees by name or email..."
          ariaLabel="Search employees"
        />

        {usersQuery.isLoading ? (
          <p className="py-6 text-center text-sm text-muted">Loading employees...</p>
        ) : candidates.length === 0 ? (
          <EmptyState
            icon={UserPlus}
            title="Everyone in the company is already on this project"
            description="Invite new employees from the Team page if someone is missing."
          />
        ) : (
          <div className="max-h-56 overflow-y-auto rounded-control border border-line divide-y divide-line">
            {candidates.map((u) => {
              const selected = selectedUserId === u._id;
              return (
                <button
                  key={u._id}
                  type="button"
                  onClick={() => setSelectedUserId(u._id)}
                  className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors ${
                    selected ? "bg-primary-soft" : "hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Avatar name={u.name} src={u.avatarUrl} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-ink">{u.name}</p>
                      <p className="truncate text-xs text-muted">{u.email}</p>
                    </div>
                  </div>
                  <span
                    className={`h-4 w-4 rounded-full border ${
                      selected
                        ? "border-primary bg-primary"
                        : "border-slate-300 bg-surface"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        )}

        <Select
          label="Project role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          options={[
            { value: "member", label: "Member — view minutes, manage own tasks" },
            { value: "manager", label: "Manager — review & approve MoM, manage tasks" },
            { value: "admin", label: "Admin — full project control & approvals" },
          ]}
        />
      </div>
    </Modal>
  );
}
