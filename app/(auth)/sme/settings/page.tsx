import { getLoggedInUser, getLoggedInUserOrganization } from "@/lib/user";
import ProfileCard from "./profilecard";
import CompanyCard from "./companycard";


const SMESettings = async () => {

  const initialUserData = getLoggedInUser();
  const initialOrganizationData = getLoggedInUserOrganization();
  
  const [userData, organizationData] = await Promise.all([initialUserData, initialOrganizationData]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-display font-bold text-foreground tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-2 text-lg">Manage your account and preferences.</p>
      </div>

      {/* Profile Information */}
      <ProfileCard user={userData}/>

      {/* Company Details */}
      <CompanyCard organization={organizationData}/>

    </div>
  );
};





export default SMESettings;
