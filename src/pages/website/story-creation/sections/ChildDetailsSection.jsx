import { useState } from "react";
import FormSection from "../../../../components/molecules/FormSection";
import FormField from "../../../../components/molecules/FormField";
const genderOptions = [
  { value: "boy", label: "ولد (بطل شجاع)" },
  { value: "girl", label: "بنت (أميرة مغامرة)" },
];

const interestOptions = [
  "حب الاستكشاف والعلوم",
  "عاشق للكتب والقصص والمغامرات",
  "حب بناء الأشياء والاختراع",
  "حب مساعدة الآخرين والحيوانات",
];

const initialChildDetails = {
  childName: "",
  childAge: "",
  gender: "",
  friendName: "",
  favoriteAnimal: "",
  city: "",
  interests: [],
};

export default function ChildDetailsSection() {
  const [childDetails, setChildDetails] = useState(initialChildDetails);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setChildDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const toggleInterest = (interest) => {
    setChildDetails((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((item) => item !== interest)
        : [...prev.interests, interest],
    }));
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-6 pb-6">
      <FormSection
        number={1}
        total={5}
        title="بيانات الطفل والبطل"
        description="الاسم، العمر، نوع القصة، الصديق، الحيوان المفضل، المدينة والاهتمامات"
      >
        <div className="space-y-6">
          {/* Child name and age */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FormField
              label="اسم الطفل / البطل"
              name="childName"
              placeholder="مثال: ريان"
              value={childDetails.childName}
              onChange={handleChange}
              required
            />

            <FormField
              label="عمر الطفل"
              name="childAge"
              type="number"
              min={1}
              placeholder="مثال: 6 سنوات"
              value={childDetails.childAge}
              onChange={handleChange}
              required
            />
          </div>

          {/* Gender */}
          <fieldset className="space-y-2">
            <legend className="font-body text-sm text-primary dark:text-white">
              نوع بطل القصة
              <span className="mr-1 text-red-500">*</span>
            </legend>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {genderOptions.map((option) => (
                <label
                  key={option.value}
                  className="
                                        flex cursor-pointer
                                        items-center justify-between
                                        rounded-xl border border-primary/10
                                        bg-primary/10 px-4 py-3
                                        font-body text-sm text-primary
                                        dark:border-white/10
                                        dark:bg-white/10
                                        dark:text-white
                                    "
                >
                  <span>{option.label}</span>

                  <input
                    type="radio"
                    name="gender"
                    value={option.value}
                    checked={childDetails.gender === option.value}
                    onChange={handleChange}
                    required
                    className="
                                            size-4 accent-primary
                                            dark:accent-secondary
                                        "
                  />
                </label>
              ))}
            </div>
          </fieldset>

          {/* Additional details */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <FormField
              label="اسم الصديق الأقرب"
              name="friendName"
              placeholder="زيد"
              value={childDetails.friendName}
              onChange={handleChange}
            />

            <FormField
              label="الحيوان المفضل / الأليف"
              name="favoriteAnimal"
              placeholder="التنين الصغير، نمر"
              value={childDetails.favoriteAnimal}
              onChange={handleChange}
            />

            <FormField
              label="المدينة أو الحي"
              name="city"
              placeholder="الرياض"
              value={childDetails.city}
              onChange={handleChange}
            />
          </div>

          {/* Interests */}
          <fieldset className="space-y-3">
            <legend className="font-body text-sm text-primary dark:text-white">
              ما الشيء الذي يفضله طفلك أكثر؟
            </legend>

            <div className="flex flex-wrap gap-2">
              {interestOptions.map((interest) => {
                const isSelected = childDetails.interests.includes(interest);

                return (
                  <button
                    key={interest}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleInterest(interest)}
                    className={`
                                            cursor-pointer rounded-full
                                            border px-4 py-2
                                            font-body text-xs
                                            transition-colors duration-300
                                            ${
                                              isSelected
                                                ? `
                                                        border-primary
                                                        bg-primary text-white
                                                        dark:border-secondary
                                                        dark:bg-secondary
                                                        dark:text-primary
                                                    `
                                                : `
                                                        border-transparent
                                                        bg-primary/10
                                                        text-primary/80
                                                        hover:border-primary
                                                        dark:bg-white/10
                                                        dark:text-white/80
                                                        dark:hover:border-secondary
                                                    `
                                            }
                                        `}
                  >
                    {interest}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>
      </FormSection>
    </div>
  );
}
