
import {test as base} from '@playwright/test'

type myFixtures={
    helloWorld:string
    selvaFixture:string
}

type myWorkerFixture ={
    WorkerCustomFixture: string
}


export const test = base.extend<myFixtures, myWorkerFixture>({

    helloWorld: async({}, use:any)=>{

       const hello = "I am from hello world fixture"
        
        await use(hello);
    },


    selvaFixture: async({helloWorld}, use:any)=>{

        const greatDay = `${helloWorld}  This is from greatDay`;
        await use(greatDay);
    },

    WorkerCustomFixture: [async ({}, use:any, workerInfo)=>{

        const workIndex = workerInfo.workerIndex;

        const finalFixMessage = 'Worker Index is ' + ` ${workIndex}`

        
        await use(finalFixMessage);

    }, {scope: 'worker'}]
})