import { getTasks } from '@/lib/tasks';
import React from 'react';
import TasksCard from './../../components/TasksCard';
import { AddTasks } from '@/components/AddTasks';

const TasksPage = async () => {

    const tasks = await getTasks()
    return (
        <div className='container mx-auto space-y-6'>
            <h2 className='text-2xl text-center font-bold py-10'>Tasks data : {tasks.length}</h2>

            <AddTasks></AddTasks>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                {
                    tasks.map(task => <TasksCard key={task.id} task={task}></TasksCard>)
                }
            </div>
        </div>
    );
};

export default TasksPage;