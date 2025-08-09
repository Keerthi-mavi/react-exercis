import React, { useState } from "react";
import {
    useForm,
    Controller,
    useFieldArray,
    SubmitHandler,
} from "react-hook-form";
const formSchema = [
    {
        type: "text",
        label: "Name",
        name: "name",
        params: { required: "Name is required" }
    },
    {
        type: "text",
        label: "Age",
        name: "age",
        params: { required: "Age is required" }
    },
    {
        type: "text",
        label: "MailID",
        name: "mailID",
        params: {
            required: "Please Enter your mailID",
            pattern: {
                value: /^\S+@\S+$/i,
                message: 'Invalid email address'
            }

        }
    },
    {
        type: "select",
        label: "Role",
        name: "role",
        options: ["Student", "Employee"],
        params: { required: "Please select a role" }
    },
    {
        type: "text",
        label: "Degree",
        name: "degree",
        showIf: { role: "Student" }
    },
    {
        type: "text",
        label: "College Name",
        name: "collgeName",
        showIf: { role: "Student" }
    },
    {
        type: "text",
        label: "Company",
        name: "company",
        showIf: { role: "Employee" }
    },
    {
        type: "text",
        label: "Experience",
        name: "experience",
        showIf: { role: "Employee" }
    },
    {
        type: "text",
        label: "Location",
        name: "location",
        showIf: { role: "Employee" }
    }
];
function Form() {
    const [formData, setFormData] = useState({});
    const {
        control,
        register,
        handleSubmit,
        watch,
        setError,
        getValues,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: {
            name: "",
            age: "",
            role: ""
        },
    });

    const watchedValues = watch();
    const handleChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const shouldShow = (field) => {
        if (!field.showIf) return true;
        return Object.entries(field.showIf).every(
            ([key, val]) => watchedValues[key] === val
        );
    };
    const onSubmit = async (data) => {
        // setError("");
        try {
            //const response = await simulatedApi(data);
            console.log("Success:");
        } catch (error) {
            console.error("Error:", error);
            // setError("root", {
            //     message: error.message,
            // });
        }
    };
    const renderField = (field) => {
        switch (field.type) {
            case "text":
                return (
                    <div className="flex flex-col">
                        <label htmlFor={field.name} className="font-medium mb-1">
                            {field.label}
                        </label>
                        <input
                            {...register(field.name, { ...field.params })}
                            className="border-2 p-1"
                        />
                        {errors[field.name] && (
                            <p style={{ color: "orangered" }}>{errors[field.name].message}</p>
                        )}
                    </div>
                );
            case "select":
                return (
                    <div className="flex flex-col">
                        <label htmlFor={field.name} className="font-medium mb-1">
                            {field.label}
                        </label>
                        <select {...register(field.name, { ...field.params })}
                            className="bg-slate-200 p-1 rounded-sm" defaultValue="">

                            <option value="" disabled>Select role</option>
                            {field.options.map(opt => (
                                <option key={opt} value={opt} className="hover:bg-slate-100">{opt}</option>
                            ))}

                        </select>

                        {errors['role'] && (
                            <p style={{ color: "orangered" }}>{errors[field.name].message}</p>
                        )}
                    </div>

                );
            default:
                return null;
        }
    };

    return (
        <div className="w-[100%] h-[calc(100%-68px)] flex justify-center bg-stone-100">

            <section className="mt-7 w-3/5 h-max bg-white p-8 rounded-lg shadow-xl">
                <h1 className="text-center text-xl p-4 mb-2 font-semibold"> Dynamic Form Rendering with JSON</h1>
                <form onSubmit={handleSubmit(onSubmit)}>
                    {formSchema.filter(shouldShow).map((field, idx) => (
                        <div key={idx} style={{ marginBottom: "1rem" }}>
                            {renderField(field)}
                        </div>
                    ))}
                    <button type="submit" className="rounded-sm px-2 py-1 bg-green-400 hover:bg-green-300 ">Submit</button>
                </form>
            </section>
        </div>

    );
}

export default Form;



// Controller is used when you're working with custom or third-party components that don’t expose a ref or don’t behave like native form elements. These components often manage their own internal state and don’t integrate directly with React Hook Form’s register.
