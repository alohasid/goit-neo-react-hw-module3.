import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { nanoid } from 'nanoid';

const validationSchema = Yup.object({
    name: Yup.string().min(3).max(50).required('Name is required'),
    number: Yup.string().min(3).max(50).required('Number is required'),
});
export default function ContactForm({ onSubmit }) {
    const handleSubmit = (values, { resetForm }) => {
        onSubmit({ id: nanoid(), ...values });
        resetForm();
    };

    return (
        <Formik
            initialValues={{ name: '', number: '' }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
        >
            <Form className="form">
                <label className="label">
                    Name
                    <Field className="input" type="text" name="name" />
                    <ErrorMessage className="error" name="name" component="div" />
                </label>
                <label className="label">
                    Number
                    <Field className="input" type="text" name="number" />
                    <ErrorMessage className="error" name="number" component="div" />
                </label>
                <button className="button" type="submit">Add Contact</button>
            </Form>
        </Formik>
    );
}