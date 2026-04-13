package com.smartwallet.logging;


import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;


@Aspect
@Component
public class LoggingAspect {

    private final Logger logger = LoggerFactory.getLogger(LoggingAspect.class);


    @Around("execution(* com.smartwallet.service.*.*(..))")
    public Object logAround(ProceedingJoinPoint joinPoint) throws Throwable{

        String methodName = joinPoint.getSignature().toShortString();

        long start = System.currentTimeMillis();

        logger.info("method Started => {}", methodName);

        try {
            Object result  = joinPoint.proceed();
            long duration = System.currentTimeMillis() - start;

            logger.info("Method finshed : {} ({}ms)", methodName, duration);

            return result;
        }
        catch(Exception ex){
            logger.error("Exception in {}: {}",methodName, ex.getMessage());

            throw ex;
        }
    }


}
