package com.example.employee_management.service;

import com.example.employee_management.dto.EmployeeDto;
import com.example.employee_management.entity.Employee;
import com.example.employee_management.exception.ResourceNotFoundException;
import com.example.employee_management.mapper.EmployeeMapper;
import com.example.employee_management.repository.EmployeeRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@AllArgsConstructor
@Service
public class EmployeeServiceImpl implements EmployeeService {
       private EmployeeRepository employeeRepository;

       @Override
       public EmployeeDto createEmployee(EmployeeDto employeeDto) {
           System.out.println(employeeDto.getFirstName());
           System.out.println(employeeDto.getLastName());
           System.out.println(employeeDto.getEmail());

            Employee employee= EmployeeMapper.mapToEmployee(employeeDto);
            Employee createdEmployee=employeeRepository.save(employee);
            return EmployeeMapper.mapToEmployeeDto(createdEmployee);
       }

       @Override
       public EmployeeDto getEmployeeById(Long employeeId){
              Employee employee=employeeRepository.findById(employeeId).orElseThrow(
                      () -> new ResourceNotFoundException("Employee is not Exists with given Id:" + employeeId)
              );
              return EmployeeMapper.mapToEmployeeDto(employee);
       }

       @Override
       public List<EmployeeDto> getAllEmployees() {
               List<Employee> employees=employeeRepository.findAll();
               return employees.stream().map((employee)->EmployeeMapper.mapToEmployeeDto(employee)).collect(Collectors.toList());
       }

       @Override
       public EmployeeDto updateEmployee(Long employeeId, EmployeeDto updateEmployeeDto) {
            Employee employee=employeeRepository.findById(employeeId).orElseThrow(
                    () -> new ResourceNotFoundException("Employee is not Exists with given Id:" + employeeId)
            );
            employee.setFirstName(updateEmployeeDto.getFirstName());
            employee.setLastName(updateEmployeeDto.getLastName());
            employee.setEmail(updateEmployeeDto.getEmail());
            employeeRepository.save(employee);
            return EmployeeMapper.mapToEmployeeDto(employee);
       }

       @Override
       public void deleteEmployee(Long employeeId) {
           Employee employee=employeeRepository.findById(employeeId).orElseThrow(
                   () -> new ResourceNotFoundException("Employee is not Exists with given Id:" + employeeId)
           );
           employeeRepository.deleteById(employeeId);


       }

}
