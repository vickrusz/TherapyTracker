export const parseAssistLevel = (text) => {
  const assistLevels = [
    "Independent",
    "Supervision",
    "CGA/SBA",
    "min/CGA",
    "min/mod A",
    "mod/max A",
    "max/total A",
    "SBA",
    "CGA",
    "min A",
    "mod A",
    "max A",
    "total A",
  ];

  const assistMatch = text.match(
    /\b(CGA\/SBA|min\/CGA|min\/mod\s*A|mod\/max\s*A|max\/total\s*A|Independent|Supervision|SBA|CGA|min\s*A|mod\s*A|max\s*A|total\s*A|S)\b/i
  );

  if (!assistMatch) return null;

  if (assistMatch[0].toLowerCase() === "s") {
    return "Supervision";
  }

  return (
    assistLevels.find(
      (level) =>
        level.toLowerCase().replace(/\s/g, "") ===
        assistMatch[0].toLowerCase().replace(/\s/g, "")
    ) ?? null
  );
};
