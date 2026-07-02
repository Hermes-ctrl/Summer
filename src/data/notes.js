// Sample notes. Swap this out for real data (API / localStorage) later.
export const CATEGORIES = {
  Personal: {
    label: "Personal",
    text: "text-personal",
    bg: "bg-personal",
    soft: "bg-personal-soft",
  },
  Work: {
    label: "Work",
    text: "text-work",
    bg: "bg-work",
    soft: "bg-work-soft",
  },
  Study: {
    label: "Study",
    text: "text-study",
    bg: "bg-study",
    soft: "bg-study-soft",
  },
};

export const initialNotes = [
  {
    id: "note-1",
    title: "Weekend trip packing list",
    body: "Hiking boots, rain shell, the good headlamp (not the dim one), tent stakes, water filter. Check trailhead parking permit before we leave.",
    category: "Personal",
    updatedAt: "2026-06-28",
  },
  {
    id: "note-2",
    title: "Q3 roadmap — open questions",
    body: "Confirm budget for the search revamp before Thursday's planning review. Need sign-off from design on the empty-state copy.",
    category: "Work",
    updatedAt: "2026-06-30",
  },
  {
    id: "note-3",
    title: "Linear algebra — eigenvectors",
    body: "Av = λv. Remember: eigenvectors show direction that doesn't change under the transformation, eigenvalue is just the scale factor. Review problem set 4 before Friday's quiz.",
    category: "Study",
    updatedAt: "2026-06-29",
  },
  {
    id: "note-4",
    title: "Standup notes — sync w/ Priya",
    body: "Blocked on the payments API key rotation. Ask infra team for a staging key so we don't hold up QA. Follow up async if no reply by noon.",
    category: "Work",
    updatedAt: "2026-06-27",
  },
];
