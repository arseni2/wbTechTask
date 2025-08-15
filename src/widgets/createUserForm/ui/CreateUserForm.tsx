import { Box, Button, FormControl, FormHelperText, Input, InputLabel, TextField, Typography } from '@mui/material'
import { type ChangeEvent, type FormEvent, useState } from 'react'

export type FormValues = {
    firstName: string
    lastName: string
}

type PropsType = {
    title?: string
    initialValues?: FormValues
    onSubmit: (values: FormValues) => void
    isEditing?: boolean
}

export const CreateUserForm = ({
                                   title,
                                   initialValues,
                                   onSubmit,
                                   isEditing = false,
                               }: PropsType) => {
    const [formValues, setFormValues] = useState<FormValues>({
        firstName: initialValues?.firstName || '',
        lastName: initialValues?.lastName || '',
    })

    const [errors, setErrors] = useState<{ firstName?: string; lastName?: string }>({})
    const [touched, setTouched] = useState({ firstName: false, lastName: false })

    const validateField = (name: keyof FormValues, value: string) => {
        if (!value.trim()) {
            return name === 'firstName' ? 'Имя обязательно' : 'Фамилия обязательна'
        }
        return ''
    }

    const validateForm = (values = formValues) => {
        const newErrors = {
            firstName: validateField('firstName', values.firstName),
            lastName: validateField('lastName', values.lastName),
        }
        setErrors(newErrors)
        return !newErrors.firstName && !newErrors.lastName
    }

    const handleBlur = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setTouched((prev) => ({ ...prev, [name]: true }))
        setErrors((prev) => ({ ...prev, [name]: validateField(name as keyof FormValues, value) }))
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormValues((prev) => {
            const updated = { ...prev, [name]: value }
            if (touched[name as keyof FormValues]) {
                setErrors((prev) => ({ ...prev, [name]: validateField(name as keyof FormValues, value) }))
            }
            return updated
        })
    }

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        setTouched({ firstName: true, lastName: true })

        if (!validateForm()) return

        onSubmit(formValues)

        if (!isEditing) {
            setFormValues({ firstName: '', lastName: '' })
            setErrors({})
            setTouched({ firstName: false, lastName: false })
        }
    }

    const isFormInvalid = !formValues.firstName.trim() || !formValues.lastName.trim() || !!errors.firstName || !!errors.lastName

    return (
        <form onSubmit={handleSubmit}>
            <Box display="flex" flexDirection="column" gap={2} p={2}>
                <Typography variant="h4" align="center">
                    {title || (isEditing ? 'Редактировать пользователя' : 'Создать пользователя')}
                </Typography>

                <TextField
                    label="Имя"
                    name="firstName"
                    value={formValues.firstName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.firstName && !!errors.firstName}
                    helperText={touched.firstName && errors.firstName}
                    required
                    fullWidth
                />

                <TextField
                    label="Фамилия"
                    name="lastName"
                    value={formValues.lastName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={touched.lastName && !!errors.lastName}
                    helperText={touched.lastName && errors.lastName}
                    required
                    fullWidth
                />

                <Button type="submit" variant="contained" color="primary" disabled={isFormInvalid}>
                    {isEditing ? 'Сохранить' : 'Создать'}
                </Button>
            </Box>
        </form>
    )
}