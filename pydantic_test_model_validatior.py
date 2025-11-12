from pydantic import BaseModel,EmailStr,AnyUrl,Field,field_validator,model_validator
from typing import Optional,List,Dict,Annotated
class Vehicle(BaseModel):
    name:Annotated[str,Field(...,max_length=50,description='Name of the vehicle',example='Toyota Camry')]
    cc:int
    color:str
    price:Annotated[float,Field(gt=0,description='Price of the vehicle',example=25000.00)]
    speed:Optional[list[int]] =[100,200]
    price_depending_on_color:Dict[str,float]
    @model_validator(mode='after')
    @classmethod
    def validation(cls,v):
        if(v.cc<500 or v.price<1000):
            raise ValueError('Engine capacity must be at least 500cc and price at least $1000')


def input_vehcile_info(v:Vehicle):
    print(f'Vehicle Name:{v.name}'
          f'\nEngine Capacity:{v.cc}cc'
          f'\nColor:{v.color}'  )
    print(f'Price:${v.price:,.2f}')
    print(f'Speed Options:{v.speed}')
    print('Price depending on color:')
    for color,price in v.price_depending_on_color.items():
        print(f'  {color}: ${price:,.2f}')


to_be_input={'name':'Toyota Camry',
              'cc':'250',
              'color':'Red',
              'price':30000.00,
              'price_depending_on_color':{'Red':30500.00,'Blue':30000.00,'Black':31000.00}}
v1=Vehicle(**to_be_input)
input_vehcile_info(v1)
