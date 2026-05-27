import { Formik, Form, Field, ErrorMessage} from "formik";
import { useId } from "react";
import { nanoid } from "nanoid";
import * as Yup from "yup";

export default function ContactForm({onAdd}) {

    const nameFieldId = useId();
    const phoneFieldId = useId();

    const AddFormSchema = Yup.object().shape({
        name: Yup.string().min(3, "Too short").max(50, "Too Long").required('Required'),
        number: Yup.string().min(3, "Too short").max(50, "Too Long").required('Required'),
    });
 
    const handleSubmit = (values, actions) => {
        const newContact = {
            id: nanoid(),
            name: values.name,
            number: values.number,
        };
        onAdd(newContact);
        actions.resetForm();
    };

    return (
        <Formik initialValues={{name: "", number: ""}} onSubmit={handleSubmit} validationSchema={AddFormSchema}>
            <Form>
                <label htmlFor={nameFieldId}>Phone Name</label>
                <Field type="text" name="name" id={nameFieldId} />
                <ErrorMessage name="name" component="span" style={{ color: "red", fontSize: "12px" }}/>

                <label htmlFor={phoneFieldId}>Phone Number</label>
                <Field type="phone" name="number" id={phoneFieldId} />
                <ErrorMessage name="number" component="span" style={{ color: "red", fontSize: "12px" }}/>

                <button type="submit">Add Phone Number</button>
            </Form>
        </Formik>
    );
};

