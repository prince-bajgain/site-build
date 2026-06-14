import { useCreateContactMessage, useGetContactInfo } from "@/hooks/public/contact";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { ContactSkeleton } from "../loader/contact";
import { Button } from "@/components/ui/button";
import Container from "@/components/ui/container";

export type ContactTheme = {
    pageBackground: string;
    contactFormBackground: string;
    contactInfoBackground: string;
    ctaBackground: string;
    sectionBackground: string;
    cardBackground: string;
    accentColor: string;
    textColor: string;
    mutedTextColor: string;
    headingColor: string;
    borderColor: string;
    overlayColor: string;
    inputBackground: string;
    inputBorderColor: string;
    buttonBackground: string;
    buttonHoverBackground: string;
    buttonTextColor: string;
    heroTextColor: string;
};

export type ContactPageProps = {
    title?: string;
    description?: string;
    heroImage?: string;
    storyTitle?: string;
    storyText?: string;
    theme?: Partial<ContactTheme>;
};

const DEFAULT_THEME: ContactTheme = {
    pageBackground: '#ffffff',
    contactFormBackground: '#fdfdfd',
    contactInfoBackground: '#ffffff',
    ctaBackground: '#ffffff',
    sectionBackground: '#ffffff',
    cardBackground: '#ffffff',
    accentColor: '#C9960C',
    textColor: '#15395B',
    mutedTextColor: '#AB800A',
    headingColor: '#0B1E31',
    borderColor: 'rgba(201, 150, 12, 0.30)',
    overlayColor: 'rgba(8, 19, 31, 0.45)',
    inputBackground: 'transparent',
    inputBorderColor: 'rgba(201, 150, 12, 0.30)',
    buttonBackground: '#C9960C',
    buttonHoverBackground: '#AB800A',
    buttonTextColor: '#ffffff',
    heroTextColor: '#ffffff',
};

const mergeTheme = (theme?: Partial<ContactTheme>): ContactTheme => ({
    ...DEFAULT_THEME,
    ...theme,
});

export default function ContactPage({
    storyTitle = 'Get In Touch',
    storyText = "Whether you have a question about our suites or wish to make a special request, our concierge team is at your service.",
    theme,
}: ContactPageProps) {
    const colors = mergeTheme(theme);

    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        message: "",
        phone: "",
    });
    // Create contact message
    const contactMutation = useCreateContactMessage();

    // Get contact info
    const { data: contactInfoData, isLoading } = useGetContactInfo();
    const contact = contactInfoData?.data;

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        await contactMutation.mutateAsync({
            name: formData.fullName,
            email: formData.email,
            message: formData.message,
            phone_number: formData.phone,
        });
        setFormData({
            fullName: "",
            email: "",
            message: "",
            phone: "",
        });
    };

    const contactInfo = [
        {
            icon: <MapPin size={18} className="mt-0.5 shrink-0" style={{ color: colors.buttonTextColor }} />,
            text: contact?.address1 || "450 Lexicon Avenue, Financial District, New York, NY 10004",
        },
        {
            icon: <Phone size={18} className="shrink-0" style={{ color: colors.buttonTextColor }} />,
            text: contact?.phone_number1 || "+1 (212) 888-ARCH",
        },
        {
            icon: <Mail size={18} className="shrink-0" style={{ color: colors.buttonTextColor }} />,
            text: contact?.email1 || "arveshchaudhary@gmail.com",
        },
    ];

    return (
        <section className="py-16" style={{ backgroundColor: colors.pageBackground }}>
            <Container>
                {isLoading ? (
                    <ContactSkeleton />
                ) : (
                    <div className="flex flex-col md:flex-row gap-8">

                        {/* Left — Get in Touch */}
                        <div className="flex flex-col gap-6 md:w-1/2">
                            <div>
                                <h2
                                    className="text-2xl md:text-3xl font-bold mb-3"
                                    style={{ color: colors.headingColor, fontFamily: "var(--font-cormorant)" }}
                                >
                                    {storyTitle}
                                </h2>
                                <p className="text-sm leading-relaxed" style={{ color: colors.textColor }}>
                                    {storyText}
                                </p>
                            </div>

                            {/* Contact Info */}
                            <ul className="flex flex-col gap-4">
                                {contactInfo.map((item, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <span className="p-2 rounded-sm" style={{ backgroundColor: colors.accentColor }}>
                                            {item.icon}
                                        </span>
                                        <span className="text-sm leading-relaxed mt-1" style={{ color: colors.textColor }}>
                                            {item.text}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            {/* Map */}
                            <div className="w-full h-52 overflow-hidden rounded-sm">
                                {contact?.imap && (
                                    <div className="w-full h-full">
                                        <iframe
                                            src={
                                                contact.imap?.match(/src="([^"]+)"/)?.[1] ||
                                                contact.imap?.replace(/"/g, "").trim()
                                            }
                                            className="w-full h-full border-0 rounded-sm"
                                            allowFullScreen
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                            title="Hotel Location"
                                        />
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Right — Send a Message */}
                        <div className="md:w-1/2 p-6 flex flex-col gap-6 rounded-sm" style={{ backgroundColor: colors.contactFormBackground }}>
                            <h2
                                className="text-2xl md:text-3xl font-bold"
                                style={{ fontFamily: "var(--font-cormorant)", color: colors.headingColor }}
                            >
                                Send a Message
                            </h2>

                            <div className="flex flex-col gap-5">
                                <div className="flex flex-col md:flex-row gap-4">
                                    <div className="flex-1 flex flex-col gap-1">
                                        <label className="font-bold text-[10px] tracking-widest uppercase" style={{ color: colors.mutedTextColor }}>
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            name="fullName"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                            className="bg-transparent border-b text-sm py-2 outline-none"
                                            style={{ borderColor: colors.inputBorderColor, color: colors.textColor, backgroundColor: colors.inputBackground }}
                                        />
                                    </div>

                                    <div className="flex-1 flex flex-col gap-1">
                                        <label className="font-bold text-[10px] tracking-widest uppercase" style={{ color: colors.mutedTextColor }}>
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="bg-transparent border-b text-sm py-2 outline-none"
                                            style={{ borderColor: colors.inputBorderColor, color: colors.textColor, backgroundColor: colors.inputBackground }}
                                        />
                                    </div>
                                </div>

                                <div className="flex-1 flex flex-col gap-1">
                                    <label className="font-bold text-[10px] tracking-widest uppercase" style={{ color: colors.mutedTextColor }}>
                                        Phone Number
                                    </label>
                                    <input
                                        type="text"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="bg-transparent border-b text-sm py-2 outline-none"
                                        style={{ borderColor: colors.inputBorderColor, color: colors.textColor, backgroundColor: colors.inputBackground }}
                                    />
                                </div>

                                <div className="flex flex-col gap-1">
                                    <label className="font-bold text-[10px] tracking-widest uppercase" style={{ color: colors.mutedTextColor }}>
                                        Your Message
                                    </label>
                                    <textarea
                                        name="message"
                                        rows={5}
                                        value={formData.message}
                                        onChange={handleChange}
                                        className="bg-transparent border-b text-sm py-2 resize-none outline-none"
                                        style={{ borderColor: colors.inputBorderColor, color: colors.textColor, backgroundColor: colors.inputBackground }}
                                    />
                                </div>

                                <Button
                                    onClick={handleSubmit}
                                    disabled={contactMutation.isPending}
                                    className="w-full text-xs font-bold tracking-widest uppercase py-5 cursor-pointer rounded-sm hover:opacity-90 transition-opacity"
                                    style={{ backgroundColor: colors.buttonBackground, color: colors.buttonTextColor }}
                                >
                                    {contactMutation.isPending ? "Sending..." : "Send Message"}
                                </Button>
                            </div>
                        </div>

                    </div>
                )}
            </Container>
        </section>
    );
}