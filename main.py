students = []

def add_student(name, roll_no):
    students.append({"name": name, "roll_no": roll_no})
    print("Student added:", name)

def show_students():
    for student in students:
        print(student["roll_no"], "-", student["name"])

add_student("Ammara Ferdos", 12)
show_students()