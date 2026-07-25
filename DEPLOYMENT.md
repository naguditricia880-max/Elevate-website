# Elevate Website - AWS & ALB Setup Instructions

## Prerequisites
- AWS Account
- CLI access configured
- IAM permissions for EC2, ALB, and S3

## Step 1: Create EC2 Instances

```bash
aws ec2 run-instances \
  --image-id ami-0c55b159cbfafe1f0 \
  --instance-type t3.medium \
  --key-name elevate-key \
  --security-groups elevate-sg \
  --count 2
```

## Step 2: Configure Application Load Balancer

```bash
aws elbv2 create-load-balancer \
  --name elevate-alb \
  --subnets subnet-xxxxx subnet-yyyyy \
  --security-groups sg-xxxxxxxx \
  --scheme internet-facing \
  --type application
```

## Step 3: Create Target Group

```bash
aws elbv2 create-target-group \
  --name elevate-tg \
  --protocol HTTP \
  --port 80 \
  --vpc-id vpc-xxxxxxxx \
  --health-check-enabled
```

## Step 4: Register Targets

```bash
aws elbv2 register-targets \
  --target-group-arn arn:aws:elasticloadbalancing:... \
  --targets Id=i-xxxxxxxxx Id=i-yyyyyyyyy
```

## Step 5: Configure Apache

Place the apache-config.conf in `/etc/apache2/sites-available/`:
```bash
sudo cp config/apache-config.conf /etc/apache2/sites-available/elevate.conf
sudo a2ensite elevate
sudo systemctl restart apache2
```

## Step 6: Deploy Application

Run the deployment script:
```bash
bash deploy.sh
```

## Monitoring

Monitor via AWS CloudWatch:
- ALB Health Checks
- EC2 Instance CPU/Memory
- Apache Error Logs
