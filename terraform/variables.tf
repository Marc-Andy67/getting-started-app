variable "prefix" {
    type        = string
    default     = "todolarp-env"
    description = "Prefix of the resource names"
}

variable "resource_location" {
    type        = string
    default     = "spaincentral"
    description = "Location of the resources"
}

variable "username" {
    type        = string
    default     = "azureadm"
    description = "VM username"
}