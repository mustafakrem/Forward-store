import { fetchProfileImage } from "@/utils/actions";
import { LucideUser2 } from "lucide-react";

async function UserIcon() {
  const profileImage = await fetchProfileImage()
  if (profileImage) {
    return <img src={profileImage} alt="profile" className="w-6 h-6 rounded-full" />
  }
  return (
    <div>
      <LucideUser2 className="w-6 h-6 rounded-full bg-primary" />
    </div>
  );
}

export default UserIcon