interface Props {
  title: string;
  subTitle: string;
  align?: "left" | "center" | "right";
  textWhite?: boolean;
}

const alignmentClass = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

export const SectionHeader = ({
  title,
  subTitle,
  textWhite,
  align = "left",
}: Props) => {
  return (
    <div className={`mb-8 ${alignmentClass[align]}`}>
      <h2
        className={`text-3xl font-bold tracking-tight sm:text-4xl ${textWhite ? "text-white" : "text-slate-800"}`}
      >
        {title}
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-slate-400">{subTitle}</p>
    </div>
  );
};
