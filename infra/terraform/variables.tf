variable "project" {
  description = "Prefix for every resource name."
  type        = string
  default     = "kalavigyan"
}

variable "aws_region" {
  description = "Region for the box, the bucket and the parameters."
  type        = string
  default     = "ap-south-1"
}

variable "bucket_name" {
  description = "Private media bucket."
  type        = string
  default     = "kalavigyan-media-626159998512"
}

variable "repo_slug" {
  description = "Repository folder name used under backups/."
  type        = string
  default     = "science-behind-craft"
}

variable "github_repo" {
  description = "owner/name of the repository allowed to assume the deploy role."
  type        = string
  default     = "craftecosystem-ui/KalaVigyan"
}

variable "github_oidc_subject_repo" {
  description = "Repository part of the GitHub OIDC sub claim; the craftecosystem-ui organisation issues immutable subjects (owner@id/name@id)."
  type        = string
  default     = "craftecosystem-ui@368204334/KalaVigyan@1459150589"
}

variable "github_deploy_ref" {
  description = "Git ref whose workflows may assume the deploy role."
  type        = string
  default     = "refs/heads/main"
}

variable "cors_allowed_origins" {
  description = "Browser origins allowed to PUT and GET media with presigned URLs."
  type        = list(string)
  default = [
    "https://kalavigyan.vercel.app",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
  ]
}

variable "instance_type" {
  description = "API box size."
  type        = string
  default     = "t3.large"
}

variable "root_volume_gb" {
  description = "Root volume size in GiB."
  type        = number
  default     = 40
}

variable "noncurrent_version_days" {
  description = "Days an overwritten or deleted object version is kept."
  type        = number
  default     = 90
}

variable "nightly_dump_days" {
  description = "Days a nightly database dump is kept."
  type        = number
  default     = 30
}

variable "weekly_dump_days" {
  description = "Days a weekly database dump is kept."
  type        = number
  default     = 365
}

variable "export_days" {
  description = "Days a generated export under exports/ is kept."
  type        = number
  default     = 7
}

variable "export_noncurrent_days" {
  description = "Days an expired or overwritten export under exports/ is kept as a noncurrent version."
  type        = number
  default     = 1
}

variable "page_export_owner" {
  description = "The owner folder page exports are filed under (page_export_files.PAGE_EXPORT_OWNER)."
  type        = string
  default     = "00000000-0000-0000-0000-000000000001"
}

variable "page_export_days" {
  description = "Days a page's PDF or Word file is kept, so a file of a version a removal dropped leaves the bucket."
  type        = number
  default     = 1
}

variable "narration_days" {
  description = "Days a Listen narration part or manifest under media/narration/ is kept; a block heard again after that is spoken once more."
  type        = number
  default     = 365
}

variable "voice_reply_days" {
  description = "Days a voice call's reply audio under media/voice-replies/ is kept; a reply plays for at most two minutes after its call ends."
  type        = number
  default     = 1
}

variable "deploy_artifact_days" {
  description = "Days a release tarball or deploy log under deploy/ is kept."
  type        = number
  default     = 30
}

variable "cloudfront_price_class" {
  description = "CloudFront edge set. PriceClass_200 includes India."
  type        = string
  default     = "PriceClass_200"
}

variable "log_retention_days" {
  description = "Days CloudWatch Logs keeps each of the box's log groups."
  type        = number
  default     = 30
}

variable "deploy_workflow_files" {
  description = "Workflow files (under .github/workflows) whose jobs may assume the deploy role."
  type        = list(string)
  default     = ["deploy-backend.yml", "deploy-web.yml"]
}

variable "jobs_workflow_files" {
  description = "Workflow files (under .github/workflows) whose scheduled or dispatched jobs may assume the jobs role."
  type        = list(string)
  default = [
    "alert-digest.yml",
    "answer-quality.yml",
    "coverage-enrichment.yml",
    "craft-sync.yml",
    "e2e-accounts.yml",
    "eval-questions.yml",
    "field-voices-sync.yml",
    "judge-eval.yml",
    "nightly-upkeep.yml",
    "open-data.yml",
    "paid-checks.yml",
    "retrieval-eval.yml",
  ]
}

variable "media_user_enabled" {
  description = "Keep the media IAM user and its access key. Set false, after the box runs on its instance role alone, to remove them (docs/RUNBOOK.md, Retire the media key)."
  type        = bool
  default     = true
}

variable "api_domain" {
  description = "Custom host name for the API, for example api.example.org. Empty creates nothing; when set, the certificate, the alias, the DNS records and the HTTPS origin are created (docs/RUNBOOK.md, Custom API domain)."
  type        = string
  default     = ""

  validation {
    condition     = var.api_domain == "" || can(regex("^([a-z0-9]([a-z0-9-]*[a-z0-9])?\\.)+[a-z]{2,}$", var.api_domain))
    error_message = "api_domain must be empty or a lower-case host name such as api.example.org."
  }
}

variable "api_zone_name" {
  description = "Name of the existing public Route 53 hosted zone that holds api_domain, for example example.org. Required when api_domain is set; the zone is looked up, never created here."
  type        = string
  default     = ""

  validation {
    condition     = var.api_domain == "" || (var.api_zone_name != "" && (var.api_domain == var.api_zone_name || endswith(var.api_domain, ".${var.api_zone_name}")))
    error_message = "api_zone_name must be set, and api_domain must be that zone or a name inside it."
  }
}

variable "origin_https" {
  description = "With api_domain set, true makes CloudFront call the box over HTTPS at origin.<api_domain> and swaps the security group's port 80 for 443. It is the explicit second step: set it only once https://origin.<api_domain>/health answers from the box, because nginx on the box has no 443 server until then. False leaves the origin and the security group as they are while the certificate, alias and DNS records are created."
  type        = bool
  default     = false
}

variable "origin_http_ingress" {
  description = "With the HTTPS origin on, keep port 80 open to the CloudFront prefix list beside 443. The list weighs about 55 rules of the 60 a security group may hold, so both ports need that quota raised to at least 120 first. False swaps 80 for 443."
  type        = bool
  default     = false
}
