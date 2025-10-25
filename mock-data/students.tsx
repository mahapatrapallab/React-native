type Student={
    id:any,
    name:string,
    DOB:Date,
    gender:'male'|'female'|'other',
    email:string,
    password:string,
    courses:{
        id:any,
        progress:number,
        lectures:{id:any, progress:number}[]
    }[]
}

export const Students:Student[]=[
    {
        id:1,
        name:'Draco Malfoy',
        DOB:new Date('25-02-1996'),
        gender:'male',
        email:'dracomalfoy@hogwarts.jkr',
        password:'malfoy@96',
        courses:[
            {
                id:0,
                progress:22.5,
                lectures:[{id:0,progress:60},{id:1,progress:10},{id:2,progress:20},{id:3,progress:0}]
            },
            {
                id:2,
                progress:25,
                lectures:[{id:0,progress:60},{id:1,progress:10},{id:2,progress:20},{id:3,progress:0}]
            }
        ]
    },
    {
        id:2,
        name:'Vincent Van Gough',
        DOB:new Date('20-05-1990'),
        gender:'male',
        email:'vincentmalfoy@hogwarts.jkr',
        password:'vangough',
        courses:[
            {
                id:0,
                progress:22.5,
                lectures:[{id:0,progress:60},{id:1,progress:10},{id:2,progress:20},{id:3,progress:0}]
            },
            {
                id:2,
                progress:25,
                lectures:[{id:0,progress:60},{id:1,progress:10},{id:2,progress:20},{id:3,progress:0}]
            }
        ]
    },
    {
        id:1,
        name:'Draco Malfoy',
        DOB:new Date('25-02-1996'),
        gender:'male',
        email:'dracomalfoy@hogwarts.jkr',
        password:'malfoy@96',
        courses:[
            {
                id:0,
                progress:22.5,
                lectures:[{id:0,progress:60},{id:1,progress:10},{id:2,progress:20},{id:3,progress:0}]
            },
            {
                id:2,
                progress:25,
                lectures:[{id:0,progress:60},{id:1,progress:10},{id:2,progress:20},{id:3,progress:0}]
            }
        ]
    },
]

