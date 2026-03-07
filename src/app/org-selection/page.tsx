import { OrganizationList } from "@clerk/nextjs";

export default function OrganizationSelectionPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background">
      <OrganizationList
        hidePersonal={true}
        afterCreateOrganizationUrl="/"
        afterSelectOrganizationUrl="/"
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "shadow-lg",
          },
        }}
      />
    </div>
  );
}
