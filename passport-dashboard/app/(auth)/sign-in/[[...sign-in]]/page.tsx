import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="w-full h-full">
      <SignIn 
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "bg-card border border-border shadow-md rounded-xl",
            headerTitle: "text-foreground",
            headerSubtitle: "text-muted-foreground",
            socialButtonsBlockButton: "border border-border hover:bg-secondary text-foreground",
            dividerLine: "bg-border",
            dividerText: "text-muted-foreground",
            formButtonPrimary: "bg-primary text-primary-foreground hover:bg-primary/90",
            formFieldLabel: "text-foreground font-medium",
            formFieldInput: "bg-background border-border text-foreground focus:ring-primary",
            footerActionLink: "text-primary hover:text-primary/90 font-medium",
            footerActionText: "text-muted-foreground",
            identityPreviewText: "text-foreground",
            identityPreviewEditButtonIcon: "text-muted-foreground",
          }
        }} 
      />
    </div>
  );
}
