import {IconType} from "react-icons";

export interface Course {
    id: number;
    title: string;
    instructor: Instructor;
    level: string;
    rating: number;
    students: number;
    duration: string;
    price: number;
    originalPrice: number;
    discountPrice?: number;
    badge: string;
    category: string;
    img: string;
    skills: string[];
    description: string;
    units?: number;
    certificate?: string;
    lifetimeAccess?: boolean;
    downloadable?: boolean;
    learners?: number;
    totalHours?: number;
    curriculum?: CurriculumSection[];
}
export interface CurriculumSection {
    key: string;
    lessons: number;
}
export interface Instructor {
    name: string;
    bio: string;
    photo: string;
    experience?: string;
    studentsTrained?: number;
    coursesTaught?: number;
    rating?: number;
}

export interface StatCardProps {
    title: string;
    value: string;
    change: string;
    icon: IconType;
    iconColor: string;
    unit?: string;
    subtext?: string;
}

export interface CourseCatalogProps {
    profile: boolean;
}