import React from "react";

const RoleSelection = () => {
  const [selectedRole, setSelectedRole] = useState("");

  const roles = [
    { id: "yachts", label: "Yachts", icon: "🚤" },
    { id: "suppliers", label: "Suppliers", icon: "👷" },
    { id: "comingSoon1", label: "Coming Soon", icon: "🕒" },
    { id: "comingSoon2", label: "Coming Soon", icon: "🕒" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">
        {currentStep === 1 && "Choose your role to start using YACHTEASE"}
        {currentStep === 2 && "Fill in your Primary Details"}
        {currentStep === 3 && "Create Your Account"}
      </h2>

      {currentStep === 1 && (
        <div className="grid grid-cols-2 gap-6">
          {roles.map((role) => (
            <div
              key={role.id}
              className="flex items-center justify-between p-4 border border-gray-700 rounded-md hover:bg-gray-800 cursor-pointer"
              onClick={() => setSelectedRole(role.label)}
            >
              <span className="flex items-center gap-2">
                <span>{role.icon}</span>
                <span>{role.label}</span>
              </span>
              <span>&rarr;</span>
            </div>
          ))}
        </div>
      )}

      {currentStep === 2 && (
        <div>
          <p>Primary Details Form (To Be Implemented)</p>
        </div>
      )}

      {currentStep === 3 && (
        <div>
          <p>Account Creation Form (To Be Implemented)</p>
        </div>
      )}
    </div>
  );
};

export default RoleSelection;
