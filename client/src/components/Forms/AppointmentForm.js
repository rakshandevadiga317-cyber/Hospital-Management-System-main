import React, { useContext } from "react";
import { UserContext } from '../../Context/UserContext';
import { useLanguage } from '../../Context/LanguageContext';

function AppointmentForm(props) {
    const { currentUser } = useContext(UserContext);
    const { t } = useLanguage();

    return (
        <form name={props.formName} onSubmit={props.formOnSubmit} className="p-2">
            <div className="mb-3">
                <label className="form-label small fw-bold text-secondary">
                    {t('consultationDate')}:
                </label>
                <input
                    type="text"
                    name="appDate"
                    className="form-control rounded-3 bg-light"
                    disabled
                    defaultValue={props.appDate}
                    required
                />
            </div>

            <div className="mb-3">
                <label className="form-label small fw-bold text-secondary">
                    {t('consultationTime')}:
                </label>
                <select
                    name="appTime"
                    id="appTime"
                    className="form-select rounded-3"
                    defaultValue={props.appTime}
                    required
                >
                    <option value={props.appTime}>{props.appTime}</option>
                    {(props.availableSlots || []).map((slot, idx) => {
                        if (props.appTime !== slot) {
                            return <option key={idx} value={slot}>{slot}</option>;
                        }
                        return null;
                    })}
                </select>
            </div>

            <div className="mb-3">
                <label className="form-label small fw-bold text-secondary">
                    {t('doctor')}:
                </label>
                <select
                    name="doctor"
                    id="doctor"
                    className="form-select rounded-3"
                    required
                    disabled={props.doctorSelected ? true : false}
                    defaultValue={props.doctorSelected || ''}
                >
                    <option value=''>{t('chooseDoctorPlaceholder')}</option>
                    {(props.doctorList || []).map((doctor) => {
                        const doctorFullName = `${doctor?.userId?.firstName || ''} ${doctor?.userId?.lastName || ''}`;
                        return (
                            <option key={doctor._id} value={doctor._id}>
                                Dr. {doctorFullName} ({doctor.department})
                            </option>
                        );
                    })}
                </select>
            </div>

            <div className="mb-4">
                <label className="form-label small fw-bold text-secondary">
                    {t('patientName')}:
                </label>
                <select
                    name="patient"
                    className="form-select rounded-3"
                    disabled={currentUser.userType === "Patient"}
                    defaultValue={props.patientSelected || (currentUser.userType === "Patient" ? currentUser.patientId : '')}
                >
                    {(props.patientList || []).map((patient, i) => {
                        const patientFullName = `${patient?.userId?.firstName || ''} ${patient?.userId?.lastName || ''}`;
                        return (
                            <option key={i} value={patient._id}>
                                {patientFullName}
                            </option>
                        );
                    })}
                </select>
            </div>

            <input type="hidden" name="id" defaultValue={props.appointmentId} />

            <div className="d-grid mt-4">
                <button
                    type="submit"
                    className="btn btn-primary py-2 fw-bold rounded-3"
                    style={{ backgroundColor: '#0d9488', borderColor: '#0d9488' }}
                >
                    {t('submitBooking')}
                </button>
            </div>
        </form>
    );
}

export default AppointmentForm;