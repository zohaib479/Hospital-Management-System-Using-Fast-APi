from fastapi import FastAPI,Path,HTTPException,Query
from fastapi.responses import JSONResponse
from pydantic import BaseModel,Field,computed_field
from typing import Annotated,Literal,Optional
from fastapi.middleware.cors import CORSMiddleware



class Patient (BaseModel):
    id:Annotated[str,Field(...,description="Enter an ID in String Format",examples=['P001','P002'])]
    name:Annotated[str,Field(...,description="Enter a name",examples=['Zohaib'])]
    city:Annotated[str,Field(...,description="Enter a city")]
    age:Annotated[int,Field(...,gt=0,lt=120,description='Enter your age',examples=[20,30,31])]
    gender:Annotated[Literal['male','female','saad'],Field(...,description="Enter Your Gender",examples=['male'])]
    height:Annotated[float,Field(...,description='Enter your height in meters',examples=[10.3])]
    weight:Annotated[float,Field(...,description='Enter your weight kg',examples=[50.3])]
    verdict:Optional[Literal['Obese','Normal','Overweight','Underweight']] ='Obese'
    @computed_field
    @property
    def bmi(self)->float:
        return self.weight/(self.height)**2
    
class UpdatePatient(BaseModel):
    name:Annotated[Optional[str],Field(default=None,description="Enter a name",examples=['Zohaib'])]
    city:Annotated[Optional[str],Field(default=None,description="Enter a city")]
    age:Annotated[Optional[int],Field(default=None,gt=0,lt=120,description='Enter your age',examples=[20,30,31])]
    gender:Annotated[Optional[Literal['male','female','saad']],Field(default=None,description="Enter Your Gender",examples=['male'])]
    height:Annotated[Optional[float],Field(default=None,description='Enter your height in meters',examples=[10.3])]
    weight:Annotated[Optional[float],Field(default=None,description='Enter your weight kg',examples=[50.3])]
    verdict:Optional[Literal['Obese','Normal','Overweight','Underweight']] ='None'
app=FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # or ["http://localhost:3000"] for security
    allow_credentials=True,
    allow_methods=["*"],  # ✅ This allows OPTIONS, POST, GET, PUT, etc.
    allow_headers=["*"],  # ✅ Allows all headers like Content-Type
)
import json
def load_data():
    with open('patient.json','r') as f:
        data=json.load(f)
    return data
def save_data(data):
    with open('patient.json','w') as f:
         json.dump(data,f)
@app.get('/')
def hello():
    return {'message':'Patient Management System API is running.'}

@app.get('/about')
def about():
    return {'message':'A functional API for managing patient records.'}

@app.get('/view')
def view():
    data=load_data()
    return data

@app.get('/patient/{patient_id}')
def patient(patient_id:str =Path(...,description='write Patient ID',example='P001')):
    data=load_data()
    if patient_id in data:
        return data[patient_id]
    else:
        raise HTTPException(status_code=404,detail='Patient not found')

@app.get('/sort/') 
def sort_data(sort_by:str = Query(...,description='Arttribute to sort by',example='height'),
              order:str =Query('asc',description='Sort order: asc or desc',example='asc')):
    valid_attr=['height','weight','bmi']
    if sort_by not in valid_attr:
        raise HTTPException(status_code=400,detail=f'Invalid sort attribute. Choose from {valid_attr}')
    if order not in ['asc','desc']:
        raise HTTPException(status_code=400,detail='Invalid order. Choose "asc" or "desc"')
    data=load_data()
    order_chooser=False if order=='asc' else True
    sorted_data=sorted(data.values(),key=lambda x:x[sort_by],reverse=order_chooser)
    return sorted_data


@app.post('/create')
def create_patient(patient:Patient):
    data=load_data()
    if patient.id  in data:
        raise HTTPException(status_code=400,detail="duplicate entry found")
    

    data[patient.id]=patient.model_dump(exclude=['id'])
    save_data(data)
    return JSONResponse(status_code=202,content={'message':'Patient Created Successfully'})


@app.put('/edit/{patient_id}')
def update_patient(patient_id:str,patientUpdate:UpdatePatient):
    data=load_data()
    if patient_id not in data:
        raise HTTPException(status_code=404,detail="NOT FOUND")
    
    existing_patient_info=data[patient_id]
    updated_patient_info=patientUpdate.model_dump(exclude_unset=True)#jo update huai h sirf wo
    for key,value in updated_patient_info.items():
        existing_patient_info[key]=value
        
    # data[patient_id]=existing_patient_info#wapas insert  but issue ???? bmi dubara calculate computed_field

    #dubara pydantic object banana parega 
    existing_patient_info['id']=patient_id
    pydantic_temp_obj=Patient(**existing_patient_info)

    #dubara dict mai convert krna hoga 
    existing_patient_info=pydantic_temp_obj.model_dump(exclude='id')
    data[patient_id]=existing_patient_info

    save_data(data)
    return JSONResponse(status_code=202,content={'message':'Data updated Successfully'})


@app.delete('/delete/{patient_id}')
def deletion(patient_id:str):
    data=load_data()
    if patient_id not in data:
        raise HTTPException(status_code=404,detail="NOT FOUND")
    
    del data[patient_id]
    save_data(data)
    return JSONResponse(status_code=202,content={'message':"Patient Deleted Successfully!"})

