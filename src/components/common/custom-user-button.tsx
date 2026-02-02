"use client";
import { UserButton } from "@clerk/nextjs";
import { Building2Icon, Link,  } from "lucide-react";
import { Button } from "../ui/button";

export default function CustomUserButton() {
    return (
        
              <UserButton>
                <UserButton.UserProfilePage
                label="Admin"
                labelIcon={<Building2Icon
                  className="size-4" />}
                  url="/admin"
                  >
                    <div className="p-4">
                      <h2>Admin Panel</h2>
                      {/* <OrganizationSwitcher
                      hidePersonal={true}
                      afterCreateOrganizationUrl=
                      {"/submit"} 
                      afterSelectPersonalUrl={"/submit"}
                      appearance={{
                        elements: {
                          rootBox: "W-full",
                        },
                      }}
                      /> */}
                      <Link href="/admin" className="w-full justify-start">
                      <Button size="default" className="w-full
                      justify-start">
                        Go to Admin Panel
                        </Button>
                      </Link>
                    </div>




                  </UserButton.UserProfilePage>
                   </UserButton>
    );
}