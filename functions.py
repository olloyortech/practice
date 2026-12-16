''' FUNCTIONS
(1) DEFINE vs CALL
(2) Parametr va Argument
(3) Keyword & default arguments
(4) Scope
'''

print("==== Define vs Call =====")
# build in function > print() type()
# Function - reusabl block of code!
# Instead of block {} in JAva,C , Python uses indentation! (:)


# Define - build
def greet(a):
    print(f"How do you do, {a}")


def greeting(b):
    print("greeting is executed!")
    return f"Hi {b}"

# Call - execute
result1 = greet("David")
print("result1:", result1) #Void

result2 = greeting("Martin")
print("result2:", result2)

print("===== Keyword & default arguments ====")

#Define
def give_greet(name, age=20): #default
    print("give_greet is executed")
    return f"Hi {name}, you are {age} years old!"

result3 = give_greet(name="Justin", age=28) #keyword
print("result3:", result3)

result4 = give_greet("John",) 
print("result4:", result4)


print("==== Scope ====")
b = 100 #3

#Define
def calculate(a, b): #2
    c = a * b #1
    print(f"the c value: {c}")


 #Call
calculate(5, 50)
