import React from "react";
import { getTechMeta } from "@/data/techIcons";

const TechChip = ({ tech, compact = false }) => {
  const { icons } = getTechMeta(tech);

  return (
    <span
      className={`skyrim-tech-chip${
        compact ? " skyrim-tech-chip--compact" : ""
      }`}
    >
      <span className="skyrim-tech-icons" aria-hidden="true">
        {icons.map(({ Icon, color }, index) => (
          <span
            key={`${tech}-${index}`}
            className="skyrim-perk skyrim-perk--icon"
            style={{ "--perk-color": color }}
          >
            <Icon aria-hidden="true" />
          </span>
        ))}
      </span>
      <span>{tech}</span>
    </span>
  );
};

export default TechChip;
