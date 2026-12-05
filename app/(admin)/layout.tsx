import { ClerkProvider } from "@clerk/nextjs";


export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "#2a62f4", // brand
          colorPrimaryForeground: "#ffffff",
          colorBackground: "#111c30", // panel
          colorForeground: "#ffffff", // fg
          colorMutedForeground: "#a2aaba", // ink
          colorNeutral: "#ffffff",
          colorInput: "#08101e", // soft
          colorInputForeground: "#ffffff",
          colorBorder: "#1f2c44", // line
        },
        elements: { footerAction: { display: "none" } }, // hide "Don't have an account? Sign up": admin only
      }}
    >
      {children}
    </ClerkProvider>
  );
}
