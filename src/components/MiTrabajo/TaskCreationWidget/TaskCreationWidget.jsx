import React, { useState } from 'react';
import FloatingCreateButton from './FloatingCreateButton';
import TaskCreationModal from './TaskCreationModal';

const TaskCreationWidget = ({ currentUser }) => {
    const [modalTaskInfo, setModalTaskInfo] = useState({ type: null, subLabel: null });

    console.log('TaskCreationWidget renderizado con usuario:', currentUser);

    const handleSelectTaskType = (taskType, subTaskLabel = null) => {
        setModalTaskInfo({ type: taskType, subLabel: subTaskLabel });
    };

    const handleCloseModal = () => {
        setModalTaskInfo({ type: null, subLabel: null });
    };

    return (
        <>
            <FloatingCreateButton onSelectTaskType={handleSelectTaskType} />
            <TaskCreationModal
                taskType={modalTaskInfo.type}
                subTaskLabel={modalTaskInfo.subLabel}
                onClose={handleCloseModal}
                currentUser={currentUser}
            />
        </>
    );
};

export default TaskCreationWidget;
