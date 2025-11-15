import { Button } from "@/shared/ui";
import { useState } from "react";

export const ProfileEditModal = ({ 
    isOpen, 
    onClose, 
    onSubmit, 
    isPending,
    initialData
}: { 
    isOpen: boolean; 
    onClose: () => void; 
    onSubmit: (formData: {
        full_name: string;
        age: string;
        auth_platform_source: string;
        auth_platform_interests: string;
    }) => void; 
    isPending: boolean;
    initialData: {
        full_name?: string;
        age?: number;
        auth_platform_source?: string;
        auth_platform_interests?: string;
    };
}) => {
    const [formData, setFormData] = useState({
        full_name: initialData.full_name || '',
        age: initialData.age ? initialData.age.toString() : '',
        auth_platform_source: initialData.auth_platform_source || '',
        auth_platform_interests: initialData.auth_platform_interests || '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-[#121212] border-2 border-[#5f5f5f]/40 rounded-lg p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
                <h2 className="text-2xl font-bold text-white mb-4">Edit Profile</h2>
                
                <form onSubmit={(e) => {
                    e.preventDefault();
                    onSubmit(formData);
                }}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="full_name" className="block text-white mb-1">Full Name</label>
                            <input
                                id="full_name"
                                name="full_name"
                                type="text"
                                value={formData.full_name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                className="bg-[#5f5f5f]/10 border-2 text-white border-[#5f5f5f]/40 rounded-lg p-3 w-full"
                            />
                        </div>
                        
                        <div>
                            <label htmlFor="age" className="block text-white mb-1">Age</label>
                            <input
                                id="age"
                                name="age"
                                type="number"
                                value={formData.age}
                                onChange={handleChange}
                                placeholder="Enter your age"
                                className="bg-[#5f5f5f]/10 border-2 text-white border-[#5f5f5f]/40 rounded-lg p-3 w-full"
                            />
                        </div>
                        <div>
                            <label htmlFor="auth_platform_source" className="block text-white mb-1">How did you know about us?</label>
                            <input
                                id="auth_platform_source"
                                name="auth_platform_source"
                                type="text"
                                value={formData.auth_platform_source}
                                onChange={handleChange}
                                className="bg-[#5f5f5f]/10 border-2 text-white border-[#5f5f5f]/40 rounded-lg p-3 w-full"
                            />
                        </div>
                        
                        <div>
                            <label htmlFor="auth_platform_interests" className="block text-white mb-1">What interests you about ?</label>
                            <textarea
                                id="auth_platform_interests"
                                name="auth_platform_interests"
                                value={formData.auth_platform_interests}
                                onChange={handleChange}
                                placeholder="Enter what interests you about"
                                className="bg-[#5f5f5f]/10 border-2 text-white border-[#5f5f5f]/40 rounded-lg p-3 w-full min-h-[100px]"
                            />
                        </div>
                    </div>
                    
                    <div className="flex justify-end gap-3 mt-6">
                        <Button
                            type="button"
                            onClick={onClose}
                            className="border-2 border-[#5f5f5f]/40 text-white bg-[#5f5f5f]/10 rounded-lg py-2 px-4"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="border-2 border-[#5f5f5f]/40 text-white bg-[#5f5f5f]/10 rounded-lg py-2 px-4"
                            disabled={isPending}
                        >
                            {isPending ? 'Saving...' : 'Save'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};