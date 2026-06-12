import { useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { LoaderIcon, MapPinIcon, ShuffleIcon, CameraIcon } from "lucide-react";
import { LANGUAGES } from "../constants/Themes";
import StreamContext from "../context/StreamContext";
import { useNavigate } from "react-router-dom";

const OnboardingPage = () => {
    const { OnBoarding, getUser, boardingData, showSuccess, showError } = useContext(StreamContext);
    const navigate = useNavigate();

    const [formState, setFormState] = useState({
        name: "",
        bio: "",
        nativeLang: "",
        learningLang: "",
        gender: "",
        location: "",
        profilePic: "",
    });

    useEffect(() => {
        if (boardingData) {
            setFormState({
                name: boardingData.name || "",
                bio: boardingData.bio || "",
                nativeLang: boardingData.nativeLang || "",
                learningLang: boardingData.learningLang || "",
                gender: boardingData.gender || "",
                location: boardingData.location || "",
                profilePic: boardingData.profilePic || "",
            });
        }
    }, [boardingData]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = await OnBoarding(formState);
        if (data.success) {
            showSuccess(data.message);
            navigate("/")
        }
        else {
            showError(data.message);
        }
    };

    const handleRandomAvatar = () => {
        const idx = Math.floor(Math.random() * 100) + 1; // 1-100 included
        const randomAvatar = `https://avatarapi.runflare.run/public/${idx}`;

        setFormState({ ...formState, profilePic: randomAvatar });
        toast.success("Random profile picture generated!");
    };

    return (
        <div className="min-h-screen bg-base-100 flex items-center justify-center p-4 hover:cursor-pointer">
            <div className="card bg-base-200 w-full max-w-3xl shadow-xl">
                <div className="card-body p-6 sm:p-8">
                    <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">Complete Your Profile</h1>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="flex flex-col items-center justify-center space-y-4">
                            <div className="size-32 rounded-full bg-base-300 overflow-hidden">
                                {formState.profilePic ? (
                                    <img src={formState.profilePic} alt="Profile Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="flex items-center justify-center h-full">
                                        <CameraIcon className="size-12 text-base-content opacity-40" />
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center gap-2">
                                <button type="button" onClick={handleRandomAvatar} className="btn btn-accent">
                                    <ShuffleIcon className="size-4 mr-2" />
                                    Generate Random Avatar
                                </button>
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Full Name</span>
                            </label>
                            <input type="text" name="name" value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} className="peer w-full rounded-xl border border-base-300 bg-base-100 p-4 text-sm focus:border-primary focus:outline-none" placeholder=" Your full name" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Bio</span>
                                </label>
                                <textarea name="bio" value={formState.bio} onChange={(e) => setFormState({ ...formState, bio: e.target.value })} className="textarea h-24 peer w-full rounded-xl border border-base-300 bg-base-100 p-4 text-sm focus:border-primary focus:outline-none" placeholder="Tell others about yourself and your language learning goals" />
                            </div>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Gender</span>
                                </label>
                                <select name="gender" value={formState.gender} onChange={(e) => setFormState({ ...formState, gender: e.target.value })} className="peer w-full rounded-xl border border-base-300 bg-base-100 p-4 text-sm focus:border-primary focus:outline-none">
                                    <option value="">Select</option>
                                    <option value="Men">Men</option>
                                    <option value="Women">Women</option>
                                    <option value="Others">Others</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Native Language</span>
                                </label>
                                <select name="nativeLang" value={formState.nativeLang} onChange={(e) => setFormState({ ...formState, nativeLang: e.target.value })} className="peer w-full rounded-xl border border-base-300 bg-base-100 p-4 text-sm focus:border-primary focus:outline-none">
                                    <option value="">Select your native language</option>
                                    {LANGUAGES.map((lang) => (
                                        <option key={`native-${lang}`} value={lang.toLowerCase()}>
                                            {lang}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text">Learning Language</span>
                                </label>
                                <select name="learningLang" value={formState.learningLang} onChange={(e) => setFormState({ ...formState, learningLang: e.target.value })} className="peer w-full rounded-xl border border-base-300 bg-base-100 p-4 text-sm focus:border-primary focus:outline-none">
                                    <option value="">Select language you're learning</option>
                                    {LANGUAGES.map((lang) => (
                                        <option key={`learning-${lang}`} value={lang.toLowerCase()}>
                                            {lang}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text">Location</span>
                            </label>
                            <div className="relative">
                                <MapPinIcon className="absolute top-1/2 transform -translate-y-1/2 left-3 size-5 text-base-content opacity-70 z-1" />
                                <input type="text" name="location" value={formState.location} onChange={(e) => setFormState({ ...formState, location: e.target.value })} className="peer w-full rounded-xl border border-base-300 bg-base-100 p-4 pl-10 text-sm focus:border-primary focus:outline-none" placeholder="City, Country" />
                            </div>
                        </div>


                        <button className="btn btn-primary w-full" type="submit">
                            Complete Onboarding
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};
export default OnboardingPage;