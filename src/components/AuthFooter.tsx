import Link from "next/link";

type Props = {
  text: string;
  linkText: string;
  href: string;
};

export default function AuthFooter({ text, linkText, href }: Props) {
  return (
    <p className="text-center text-sm mt-4 text-gray-600">
      {text}{" "}
      <Link href={href} className="text-blue-600 font-medium hover:underline">
        {linkText}
      </Link>
    </p>
  );
}
