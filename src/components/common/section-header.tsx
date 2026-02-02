// import { LucideIcon } from "lucide-react";

// export default function SectionHeader({
//   title,
//   icon: Icon,
//   description,
// }: {
//   title: string;
//   icon: LucideIcon;
//   description: string;
// }) {
//   return (
//     <div className="mb-12">
//       <div className="flex items-center gap-2 mb-3">
//         <Icon className="size-6 text-primary" />
//         <h2>{title}</h2>
//       </div>
//       <p className="text-muted-foreground text-lg">
//         {description}</p>
//     </div>
//   );
// }





// import { LucideIcon } from "lucide-react";

// export default function SectionHeader({
//   title,
//   icon: Icon,
//   description,
// }: {
//   title: string;
//   icon: LucideIcon;
//   description?: string;
// }) {
//   return (
//     <div className="mb-12">
//       <div className="flex items-center gap-2 mb-2">
//         <Icon className="size-6 text-primary" />
//         <h2 className="text-2xl font-bold">{title}</h2>
//       </div>

//       {description && (
//         <p className="text-muted-foreground text-sm">
//           {description}
//         </p>
//       )}
//     </div>
//   );
// }








// import { LucideIcon } from "lucide-react";

// type Props = {
//   title: string;
//   icon: LucideIcon;
//   description?: string;
// };

// export default function SectionHeader({
//   title,
//   icon: Icon,
//   description,
// }: Props) {
//   return (
//     <div className="mb-12">
//       <div className="flex items-center gap-2 mb-3">
//         <Icon className="size-6 text-primary" />
//         <h2 className="text-3xl font-bold">{title}</h2>
//       </div>

//       {description && (
//         <p className="text-muted-foreground text-lg">
//           {description}
//         </p>
//       )}
//     </div>
//   );
// }







import { LucideIcon } from "lucide-react";

type Props = {
  title: string;
  icon?: LucideIcon;   // ✅ optional
  description?: string;
};

export default function SectionHeader({
  title,
  icon: Icon,
  description,
}: Props) {
  return (
    <div className="mb-12">
      <div className="flex items-center gap-2 mb-3">
        {Icon && <Icon className="size-6 text-primary" />}
        <h2 className="text-3xl font-bold">{title}</h2>
      </div>

      {description && (
        <p className="text-muted-foreground text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
