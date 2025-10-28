import {Toaster} from "@/components/ui/toaster";
import {Toaster as Sonner} from "@/components/ui/sonner";
import {TooltipProvider} from "@/components/ui/tooltip";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import SignIn from "@/components/auth/sign-in.tsx";
import SignUp from "@/components/auth/sign-up.tsx";
import MySpace from "@/pages/profile.tsx";
import MySpaceInstructor from "@/pages/instructor-profile.tsx";
import NewCourse from "@/pages/add-course.tsx";
import Admin from "@/pages/admin.tsx";
import Profile from "@/pages/user-profile.tsx";
import NewLibrary from "@/pages/add-library.tsx";

const queryClient = new QueryClient();

const App = () => (

    <QueryClientProvider client={queryClient}>
        <TooltipProvider>
            <Toaster/>
            <Sonner/>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Index/>}/>
                    <Route path="/profile" element={<Profile/>}/>
                    <Route path="/admin" element={<Admin/>}/>
                    <Route path="/my-space" element={<MySpace/>}/>
                    <Route path="/my-space-instructor" element={<MySpaceInstructor/>}/>
                    <Route path="/my-space-instructor/new-course" element={<NewCourse/>}/>
                    <Route path="/my-space-instructor/new-library" element={<NewLibrary/>}/>
                    <Route path="/signin" element={<SignIn/>}/>
                    <Route path="/signup" element={<SignUp/>}/>
                    <Route path="*" element={<NotFound/>}/>
                </Routes>
            </BrowserRouter>
        </TooltipProvider>
    </QueryClientProvider>
);

export default App;
