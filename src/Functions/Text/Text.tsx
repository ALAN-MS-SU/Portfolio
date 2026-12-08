export function MapEmphasis({
  Text,
  className,
}: { Text: string } & Required<Pick<HTMLElement, "className">>) {
  const P: { Item: React.ReactNode }[] = [];
  Text.split("#").map((text, index) => {
    if (index % 2 === 0) {
      P.push({ Item: <span key={index}>{text}</span> });
      return;
    }
    P.push({ Item: <span key={index} className={className}>{text}</span> });
  });
  return P;
}
