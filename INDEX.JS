// $(function(){
//     $("#login").click(function(){
//           var email =  $("#email").val()
//                var password = $("#password").val()
//                if(email != "Abc@gmail.com" && password == "Abc123"){
//                     $("#emsg").html("Email is not correct")

//                     //change classes

//                     $("#email").removeClass('is-valid')
//                     $("#email").addClass('is-invalid')

//                     $("#password").removeClass('is-invalid')
//                     $("#password").addClass('is-valid')


//                     //Show Messages

//                      $("#emsg").html("Email is incorrect")
//                      $("#pmsg").html("")
//                 }

//     })
// })
 $(function(){
           
            $("#login").click(function(){
                
               var email =  $("#email").val()
               var password = $("#password").val()


               // 1 Email wrong -> email not correct
                // 1 Password wrong -> Password not correct


                // Logical Operators AND OR NOT(!) true -> false || false -> true


                if(email != "Abc@gmail.com" && password == "Abc123"){
                    $("#emsg").html("Email is not correct")

                    //change classes

                    $("#email").removeClass('is-valid')
                    $("#email").addClass('is-invalid')

                    $("#password").removeClass('is-invalid')
                    $("#password").addClass('is-valid')


                    //Show Messages

                     $("#emsg").html("Email is incorrect")
                     $("#pmsg").html("")
                }
                else if(email == "Abc@gmail.com" && password != "Abc123"){
                    $("#pmsg").html("Password is not correct")

                    $("#password").removeClass('is-valid')
                    $("#password").addClass('is-invalid')


                     $("#email").removeClass('is-invalid')
                     $("#email").addClass('is-valid')


                    //Show Messages

                     $("#emsg").html("")
                     $("#pmsg").html("password is incorrect")

                }else if(email == "Abc@gmail.com" && password == "Abc123"){
                    
                    $("#email").removeClass('is-invalid')
                    $("#password").removeClass('is-invalid')
                    $("#email").addClass('is-valid')
                    $("#password").addClass('is-valid')

                     $("#emsg").html("")
                     $("#pmsg").html("")

                     alert("Login Successfully")
                }else{

                    $("#emsg").html("email is wrong")
                    $("#pmsg").html("Password is wrong")

                    //change classes

                    $("#email").removeClass('is-valid')
                    $("#password").removeClass('is-valid')
                    $("#email").addClass('is-invalid')
                    $("#password").addClass('is-invalid')
                }


            //    if(email == "Abc@gmail.com" && password == "Abc123"){
                
            //         $("#email").removeClass('is-invalid')
            //         $("#password").removeClass('is-invalid')

            //         $("#email").addClass('is-valid')
            //         $("#password").addClass('is-valid')
            //    }else{
            //         $("#email").addClass('is-invalid')
            //         $("#password").addClass('is-invalid')
            //    }
            })
        })