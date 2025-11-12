from pydantic import BaseModel,EmailStr,AnyUrl,Field,field_validator,model_validator,computed_field
from typing import Optional,List,Dict,Annotated
class Vehicle(BaseModel):
    name:Annotated[str,Field(...,max_length=50,description='Name of the vehicle',example='Toyota Camry')]
    cc:int
    color:str
    price:Annotated[float,Field(gt=0,description='Price of the vehicle',example=25000.00)]
    speed:Optional[List[int]] =[100,200]
    price_depending_on_color:Dict[str,float]
    @computed_field
    @property
    def price_tax_include(self)->float:
        price_tax=self.price*1.8
        return price_tax

def input_vehcile_info(v:Vehicle):
    print(f'Vehicle Name:{v.name}'
          f'\nEngine Capacity:{v.cc}cc'
          f'\nColor:{v.color}'  )
    print(f'Price:${v.price:,.2f}')
    print(f'Speed Options:{v.speed}')
    print(f'Price with Tax:${v.price_tax_include:,.2f}')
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
