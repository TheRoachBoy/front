import { useState } from 'react';
import {
  User, Phone, Mail, MapPin, Edit3, Lock, Camera, Save, X
} from 'lucide-react';

export default function FarmerProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState('/images/dhanushka.jpg'); // Use public/images path from public root

  const [profileData, setProfileData] = useState({
    fullName: 'Pumal',
    email: 'pumal@hotmail.com',
    phone: '+94 771177117',
    location: 'Colombo, Sri Lanka',
    farmAddress: 'University Of Colombo , Faculty of Technology',
    farmName: 'SL Farmer',
    farmSize: '25',
    experience: '15 years',
    description: '🌿 “I believe that good food starts with good soil. My goal is to provide fresh, honest produce while protecting the earth for future generations.” – SL Farmer'
  });

  const [tempPassword, setTempPassword] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const specializations = ['Organic Vegetables', 'Seasonal Fruits', 'Pesticide Free', 'Sustainable Farming'];

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  const handlePasswordChange = () => {
    if (tempPassword.new !== tempPassword.confirm) {
      alert('New passwords do not match!');
      return;
    }
    if (tempPassword.new.length < 6) {
      alert('Password must be at least 6 characters long!');
      return;
    }
    alert('Password changed successfully!');
    setShowPasswordModal(false);
    setTempPassword({ current: '', new: '', confirm: '' });
  };

  const handlePhotoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const photoUrl = URL.createObjectURL(file);
      setProfilePhoto(photoUrl);
      alert(`Photo "${file.name}" uploaded successfully!`);
      setShowPhotoModal(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4 sm:p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="relative">
          <img
            src="/images/piyumal.jpg" // 🔁 Change this to your real background path
            alt="Farmer Background"
            className="w-full h-48 sm:h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-700/70 to-green-900/70 flex flex-col items-center justify-center text-white text-center px-4">
            <div className="relative inline-block">
              <img
                src={profilePhoto}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-white"
              />
              <button
                onClick={() => setShowPhotoModal(true)}
                className="absolute -bottom-2 -right-2 bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full"
              >
                <Camera size={16} />
              </button>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">Farmer Profile</h1>
            <p className="text-green-100">Manage your farming information</p>
          </div>
        </div>

        {/* Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 p-4 sm:p-6 mt-10">
          {/* Personal Info */}
          <div className="bg-gray-50 rounded-xl p-4 sm:p-6 border border-gray-200">
            <SectionHeader title="Personal Information" icon={<User size={24} />} onEdit={() => setIsEditing(true)} editing={isEditing} />
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label="Full Name" value={profileData.fullName} disabled={!isEditing} onChange={val => handleInputChange('fullName', val)} />
                <InputField label="Email Address" type="email" value={profileData.email} disabled={!isEditing} onChange={val => handleInputChange('email', val)} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label="Phone Number" value={profileData.phone} disabled={!isEditing} onChange={val => handleInputChange('phone', val)} />
                <InputField label="Location" value={profileData.location} disabled={!isEditing} onChange={val => handleInputChange('location', val)} />
              </div>
              <TextArea label="Farm Address" value={profileData.farmAddress} disabled={!isEditing} onChange={val => handleInputChange('farmAddress', val)} rows={3} />
            </div>
          </div>

          {/* Farm Info */}
          <div className="bg-gray-50 rounded-xl p-4 sm:p-6 border border-gray-200">
            <SectionHeader title="Farm Details" icon={<MapPin size={24} />} />
            <div className="space-y-4">
              <InputField label="Farm Name" value={profileData.farmName} disabled={!isEditing} onChange={val => handleInputChange('farmName', val)} />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField label="Farm Size (Acres)" type="number" value={profileData.farmSize} disabled={!isEditing} onChange={val => handleInputChange('farmSize', val)} />
                <InputField label="Farming Experience" value={profileData.experience} disabled={!isEditing} onChange={val => handleInputChange('experience', val)} />
              </div>
              <TextArea label="Farm Description" value={profileData.description} disabled={!isEditing} onChange={val => handleInputChange('description', val)} />
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Specializations</label>
                <div className="flex flex-wrap gap-2">
                  {specializations.map((spec, i) => (
                    <span key={i} className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full border border-green-200">{spec}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons - CENTERED */}
        <div className="px-6 py-6 flex flex-col items-center gap-4">
          {isEditing ? (
            <>
              <ActionButton onClick={handleSave} icon={<Save size={20} />} label="Save Changes" color="green" />
              <ActionButton onClick={() => setIsEditing(false)} icon={<X size={20} />} label="Cancel" color="gray" />
            </>
          ) : (
            <>
              <ActionButton onClick={() => setIsEditing(true)} icon={<Edit3 size={20} />} label="Update Profile" color="green" />
              <ActionButton onClick={() => setShowPasswordModal(true)} icon={<Lock size={20} />} label="Change Password" color="blue" />
              <ActionButton onClick={() => setShowPhotoModal(true)} icon={<Camera size={20} />} label="Upload Photos" color="purple" />
            </>
          )}
        </div>
      </div>

      {/* Password Modal */}
      {showPasswordModal && (
        <Modal title="Change Password" onClose={() => setShowPasswordModal(false)}>
          <InputField label="Current Password" type="password" value={tempPassword.current} onChange={val => setTempPassword(p => ({ ...p, current: val }))} />
          <InputField label="New Password" type="password" value={tempPassword.new} onChange={val => setTempPassword(p => ({ ...p, new: val }))} />
          <InputField label="Confirm Password" type="password" value={tempPassword.confirm} onChange={val => setTempPassword(p => ({ ...p, confirm: val }))} />
          <div className="flex flex-col sm:flex-row gap-2 mt-4 justify-center">
            <ActionButton onClick={handlePasswordChange} label="Update" color="blue" />
            <ActionButton onClick={() => setShowPasswordModal(false)} label="Cancel" color="gray" />
          </div>
        </Modal>
      )}

      {/* Photo Upload Modal */}
      {showPhotoModal && (
        <Modal title="Upload Farm Photos" onClose={() => setShowPhotoModal(false)}>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <Camera size={48} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 mb-4">Select photos to upload</p>
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="w-full text-sm text-gray-500 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
            />
          </div>
        </Modal>
      )}
    </div>
  );
}

// Reusable Components
const InputField = ({ label, value, onChange, type = "text", disabled = false }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 disabled:bg-gray-100"
    />
  </div>
);

const TextArea = ({ label, value, onChange, rows = 4, disabled = false }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      disabled={disabled}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 disabled:bg-gray-100 resize-none"
    />
  </div>
);

const ActionButton = ({ onClick, icon, label, color = "green" }) => (
  <button
    onClick={onClick}
    className={`flex items-center justify-center gap-2 bg-${color}-600 hover:bg-${color}-700 text-white px-4 py-2 rounded-lg font-medium transition-all`}
  >
    {icon}
    {label}
  </button>
);

const SectionHeader = ({ title, icon, onEdit, editing }) => (
  <div className="flex items-center justify-between mb-6">
    <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 flex items-center gap-2">
      {icon}
      {title}
    </h2>
    {onEdit && !editing && (
      <button
        onClick={onEdit}
        className="text-blue-600 hover:text-blue-700 flex items-center gap-1"
      >
        <Edit3 size={16} />
        Edit
      </button>
    )}
  </div>
);

const Modal = ({ title, children, onClose }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
    <div className="bg-white rounded-xl p-6 w-full max-w-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  </div>
);
