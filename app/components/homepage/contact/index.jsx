// @flow strict
import { personalData } from '@/utils/data/personal-data';
import Link from 'next/link';
import { BiLogoLinkedin } from "react-icons/bi";
import { CiLocationOn } from "react-icons/ci";
import { FaFacebook, FaStackOverflow } from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoGithub, IoMdCall } from "react-icons/io";
import { MdAlternateEmail } from "react-icons/md";
import ContactForm from './contact-form';

const iconClass =
  "rounded-full bg-muted p-2 text-foreground transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-primary-foreground cursor-pointer";

const iconClassLg =
  "rounded-full bg-muted p-3 text-foreground transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-primary-foreground cursor-pointer";

function ContactSection() {
  return (
    <div id="contact" className="relative my-12 mt-24 text-foreground lg:my-16">
      <div className="absolute top-24 -right-8 hidden flex-col items-center lg:flex">
        <span className="section-heading-pill-vertical w-fit">CONTACT</span>
        <span className="section-heading-stem" />
      </div>
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <ContactForm />
        <div className="lg:w-3/4 ">
          <div className="flex flex-col gap-5 lg:gap-9">
            <p className="flex items-center gap-3 text-sm md:text-xl">
              <MdAlternateEmail
                className={iconClass}
                size={36}
              />
              <span>{personalData.email}</span>
            </p>
            <p className="flex items-center gap-3 text-sm md:text-xl">
              <IoMdCall
                className={iconClass}
                size={36}
              />
              <span>
                {personalData.phone}
              </span>
            </p>
            <p className="flex items-center gap-3 text-sm md:text-xl">
              <CiLocationOn
                className={iconClass}
                size={36}
              />
              <span>
                {personalData.address}
              </span>
            </p>
          </div>
          <div className="mt-8 flex items-center gap-5 lg:mt-16 lg:gap-10">
            <Link target="_blank" href={personalData.github}>
              <IoLogoGithub
                className={iconClassLg}
                size={48}
              />
            </Link>
            <Link target="_blank" href={personalData.linkedIn}>
              <BiLogoLinkedin
                className={iconClassLg}
                size={48}
              />
            </Link>
            <Link target="_blank" href={personalData.twitter}>
              <FaXTwitter
                className={iconClassLg}
                size={48}
              />
            </Link>
            <Link target="_blank" href={personalData.stackOverflow}>
              <FaStackOverflow
                className={iconClassLg}
                size={48}
              />
            </Link>
            <Link target="_blank" href={personalData.facebook}>
              <FaFacebook
                className={iconClassLg}
                size={48}
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
