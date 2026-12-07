import { Avatar, type AvatarProps } from "../avatar/avatar";

export interface AvatarStackProps {
  images: string[];
  slots: number;
  size?: AvatarProps["size"];
}

export function AvatarStack({ images, slots, size }: AvatarStackProps) {
  const shown = images.slice(0, slots);
  const placeholders = Math.max(0, slots - shown.length);

  return (
    <span className="inline-flex items-center -space-x-2">
      {shown.map((image, index) => (
        <Avatar key={`${index}-${image}`} src={image} size={size} />
      ))}
      {Array.from({ length: placeholders }, (slot, index) => (
        <Avatar key={`placeholder-${index}`} size={size} />
      ))}
    </span>
  );
}
