import { facebook, instagram, logo, twitter } from "@/assets";
import { footerLinks } from "@/lib/utils";
import Image from "next/image";

interface FooterIconsProps {
  image: string;
}

const Footer = () => {
  return (
    <div className="flex items-start w-full py-10">
      <div className="w-full flex flex-col gap-2">
        <Image className="h-9 w-29 object-contain" src={logo} alt="Logo" />
        <p className="text-[12px] text-[#4F5665] font-medium">
          <span className="font-semibold">LaslesVPN</span> is a private virtual
          network that <br /> has unique features and has high security.
        </p>

        <div className="flex items-center -ml-2.5">
          <FooterIcons image={facebook} />
          <FooterIcons image={twitter} />
          <FooterIcons image={instagram} />
        </div>
        <p className="text-[10px] font-medium text-[#AFB5C0] -mt-2">
          ©2020LaslesVPN
        </p>
      </div>
      <div className="w-full grid grid-cols-1 md:grid-cols-3">
        {footerLinks.map((value, key) => (
          <div className="flex flex-col gap-4" key={key}>
            <p className="text-[#0B132A] font-semibold text-sm">
              {value?.title}
            </p>
            <ul className="flex flex-col gap-2">
              {value?.subLinks?.map((sub, subKey) => (
                <li
                  key={subKey}
                  className="text-[#4F5665] text-[12px] cursor-pointer font-medium"
                >
                  {sub.title}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

const FooterIcons = ({ image }: FooterIconsProps) => {
  return <Image src={image} alt="Icon" className="h-10 w-10 object-contain" />;
};

export default Footer;
