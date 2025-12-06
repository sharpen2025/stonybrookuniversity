"use client";

import { cn } from "@/lib/utils";

export type FlyItemContent = {
  contents: string[];
  list?: string[];
};

interface FlyItemContentProps {
  content: FlyItemContent;
  className?: string;
}

const FlyItemContent = ({ content, className }: FlyItemContentProps) => {
  const { contents, list } = content;

  return (
    <div className={cn("p-[0_1rem_20px_1rem] md:p-[0_30px_20px]", className)}>
      {contents.map((content) => (
        <p key={content} className="m-[20px_0] text-lg leading-9">
          {content}
        </p>
      ))}

      {list && list.length > 0 && (
        <ul className="ml-[20px]">
          {list.map((li) => (
            <li key={li} className="list-disc mt-[10px] text-lg">
              {li}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FlyItemContent;
