import {test} from "@playwright/test"

//beforeAll() hooks
test.beforeAll(async ()=>{
    console.log("Read Excel")
    console.log("Connect to DB")
    console.log("Generate test data")
})
test('Add user',async()=>
{
   console.log("Add User")
})
test('Edit user',async()=>
{
   console.log("Edit User")
})
test('Delete user',async()=>
{
   console.log("Delete User")
})
