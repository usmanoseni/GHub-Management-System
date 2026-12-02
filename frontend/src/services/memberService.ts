import api from "./api"

export interface MemberProfile {
  _id: string
  gym_id: string
  branchcode: string
  firstName: string
  middlename?: string
  lastname: string
  email: string
  phone_no?: string
  address?: string
  state?: string
  country?: string
  profile?: string
  accountStatus: string
  createdAt: string
}

export interface MemberGymSummary {
  gymName: string
  hasGymLogo: boolean
}

export interface MemberBranchSummary {
  branchName: string
  address: {
    city: string
    state: string
    country: string
  }
}

export interface MemberProfileResponse {
  member: MemberProfile
  gym: MemberGymSummary | null
  branch: MemberBranchSummary | null
}

export interface MemberProfileUpdate {
  firstName: string
  lastname: string
  middlename:string
  email: string
  phone_no: string
  address: string
  state: string
  country: string
}

let cachedMemberProfile: MemberProfileResponse | null = null
let memberProfileRequest: Promise<MemberProfileResponse> | null = null
let cachedMemberProfileImage: Blob | null = null
let memberProfileImageRequest: Promise<Blob> | null = null
let cachedGymLogo: Blob | null = null
let gymLogoRequest: Promise<Blob> | null = null
let memberDataToken: string | null | undefined
let memberProfileGeneration = 0
let memberProfileImageGeneration = 0
let gymLogoGeneration = 0

const syncMemberDataToken = () => {
  const token = localStorage.getItem("ghub_token")
  if (token !== memberDataToken) {
    memberDataToken = token
    memberProfileGeneration += 1
    memberProfileImageGeneration += 1
    gymLogoGeneration += 1
    cachedMemberProfile = null
    memberProfileRequest = null
    cachedMemberProfileImage = null
    memberProfileImageRequest = null
    cachedGymLogo = null
    gymLogoRequest = null
  }
}

export const clearMemberProfileCache = () => {
  memberDataToken = undefined
  memberProfileGeneration += 1
  memberProfileImageGeneration += 1
  gymLogoGeneration += 1
  cachedMemberProfile = null
  memberProfileRequest = null
  cachedMemberProfileImage = null
  memberProfileImageRequest = null
  cachedGymLogo = null
  gymLogoRequest = null
}

export const getMemberProfile = async () => {
  syncMemberDataToken()
  if (cachedMemberProfile) return cachedMemberProfile
  if (memberProfileRequest) return memberProfileRequest

  const generation = memberProfileGeneration
  const request = api.get<MemberProfileResponse>("/api/v1/members/me")
    .then(({ data }) => {
      if (generation === memberProfileGeneration) cachedMemberProfile = data
      return data
    })
    .finally(() => {
      if (generation === memberProfileGeneration) memberProfileRequest = null
    })
  memberProfileRequest = request
  return request
}

export const updateMemberProfile = async (updates: MemberProfileUpdate) => {
  syncMemberDataToken()
  const generation = memberProfileGeneration
  const response = await api.patch<{ message: string; member: MemberProfile }>(
    "/api/v1/members/me",
    updates,
  )
  syncMemberDataToken()
  if (generation === memberProfileGeneration && cachedMemberProfile) {
    cachedMemberProfile = { ...cachedMemberProfile, member: response.data.member }
  }
  return response.data
}

export const uploadMemberProfileImage = async (image: File) => {
  syncMemberDataToken()
  const profileGeneration = memberProfileGeneration
  const imageGeneration = memberProfileImageGeneration
  const formData = new FormData()
  formData.append("image", image)
  const response = await api.post<{ message: string; profile: string }>(
    "/api/v1/members/me/profile-image",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } },
  )
  syncMemberDataToken()
  if (profileGeneration !== memberProfileGeneration) return response.data
  if (cachedMemberProfile) {
    cachedMemberProfile = {
      ...cachedMemberProfile,
      member: { ...cachedMemberProfile.member, profile: response.data.profile },
    }
  }
  if (imageGeneration !== memberProfileImageGeneration) return response.data
  memberProfileImageGeneration += 1
  memberProfileImageRequest = null
  cachedMemberProfileImage = image
  return response.data
}

export const getMemberProfileImage = async () => {
  syncMemberDataToken()
  if (cachedMemberProfileImage) return cachedMemberProfileImage
  if (memberProfileImageRequest) return memberProfileImageRequest

  const generation = memberProfileImageGeneration
  const request = api.get<Blob>("/api/v1/members/me/profile-image", {
    responseType: "blob",
  })
    .then(({ data }) => {
      if (generation === memberProfileImageGeneration) cachedMemberProfileImage = data
      return data
    })
    .finally(() => {
      if (generation === memberProfileImageGeneration) memberProfileImageRequest = null
    })
  memberProfileImageRequest = request
  return request
}

export const getMemberGymLogo = async () => {
  syncMemberDataToken()
  if (cachedGymLogo) return cachedGymLogo
  if (gymLogoRequest) return gymLogoRequest

  const generation = gymLogoGeneration
  const request = api.get<Blob>("/api/v1/members/me/gym-logo", {
    responseType: "blob",
  })
    .then(({ data }) => {
      if (generation === gymLogoGeneration) cachedGymLogo = data
      return data
    })
    .finally(() => {
      if (generation === gymLogoGeneration) gymLogoRequest = null
    })
  gymLogoRequest = request
  return request
}

export const logoutMember = async () => {
  const response = await api.post<{ success: boolean; message: string }>(
    "/api/v1/members/auth/logout",
  )
  return response.data
}
