<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <v-row>    
            <v-col>    
                <v-card>    
                    <v-row class="px-6 py-1" >
                        <v-col cols="12" lg="3" class="py-1 px-1">
                                <BaseInput :outlined="true"  :clearable="false"  :label="$t('recruitment_id')" v-model="data.REC_ID"  @keyPressEnter="onSearchREC_ID"  :rules="validationRule.nameRules"></BaseInput>
                        </v-col>

                        <v-col cols="12" lg="9" class="py-1 px-1">
                            <v-row no-gutters>
                                <v-spacer></v-spacer>
                                <BaseButton btn_type="default" icon_type="reset" :btn_text="$t('reset')"            @onclick="actionProcess='RESET'; onProcessConfirm('RESET')" v-bind:disabled.sync="isProcessing" />
                                <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')"              @onclick="actionProcess='SAVE'; onProcessConfirm('SAVE')" v-bind:disabled.sync="isProcessing" />
                                <BaseButton btn_type="default" icon_type="popup" :btn_text="$t('popup')"            @onclick="onPopup" v-bind:disabled.sync="isProcessing" />
                                <BaseButton btn_type="default" icon_type="delete" :btn_text="$t('delete')"           @onclick="actionProcess='DELETE'; onProcessConfirm('DELETE')" v-bind:disabled.sync="isProcessing" />
                            </v-row>
                        </v-col>
                    </v-row>
                </v-card> 
            </v-col> 
        </v-row>    


     <v-form lazy-validation ref="entryForm" v-model="formIsValid">
        <v-row class="px-6 py-1">
            <v-col cols="12" lg="3"  class="px-1 py-0">
                <v-row>
                    <v-col cols='12' lg='12' align='center'>
                        <BasePhoto v-model="data.PHOTO_PK" ref="photo"></BasePhoto>
                        
                    </v-col>
                </v-row>    
            </v-col>

            <v-col cols="12" lg="9" class="px-1 py-0" >
                <v-row class="px-2 py-0">
                    <v-col cols="12" lg="12"  class="px-1 py-0" >
                        <v-row>
                            <v-col cols="12" lg="3"  class="px-1 py-0">
                                <BaseInput :outlined="true"  :clearable="false"  :label="$t('full_name')" v-model="data.REC_NM" :rules="validationRule.nameRules"></BaseInput>                               
                            </v-col>

                            <v-col cols="12" lg="3" class="px-1 py-0">
                                    
                                    <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('gender')"   :lstData="genderList" v-model="data.SEX"> </BaseSelect>                                    
                            </v-col>

                            <v-col cols="12" lg="3" class="px-1 py-0" >
                                    <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('nation')"   :lstData="nationList" v-model="data.NATION" 
                                                prepend-inner-icon="mdi-pencil-circle-outline" 
                                                @click:prepend-inner="commcodeDialog('HR0009', 'nationList')" > </BaseSelect>
                            </v-col>

                            <v-col cols="12" lg="3" class="px-1 py-0">
                                    <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('ethnic')"   :lstData="ethnicList" v-model="data.ETHNIC_TYPE" 
                                                prepend-inner-icon="mdi-pencil-circle-outline" 
                                                @click:prepend-inner="commcodeDialog('HR0015', 'ethnicList')" > </BaseSelect>                                    
                            </v-col>
                        </v-row>
                    </v-col>    
                </v-row>

                <v-row class="px-2 py-2">
                    <v-col cols="12" lg="12"  class="px-1 py-0" >
                        <v-row>
                            <v-col cols="12" lg="3" class="px-1 py-0">
                                    <BaseDatePicker null v-model="data.BIRTH_DT" outlined  :label="$t('birth_date')"  ></BaseDatePicker>                                    
                            </v-col>

                            <v-col cols="12" lg="3" class="px-1 py-0">
                                    <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('birth_place')"   :lstData="birthplaceList" v-model="data.BIRTH_PLACE" 
                                                prepend-inner-icon="mdi-pencil-circle-outline" 
                                                @click:prepend-inner="commcodeDialog('HR0021', 'birthplaceList')" > </BaseSelect>                                    
                            </v-col>

                            <v-col cols="12" lg="3" class="px-1 py-0">
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('email')" v-model="data.EMAIL"></BaseInput>                                                                   
                            </v-col>

                            <v-col cols="12" lg="3" class="px-1 py-0">
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('hand_phone')" v-model="data.HAND_PHONE"></BaseInput>                                    
                            </v-col>

                        </v-row>
                    </v-col>    
                </v-row>

                 <v-row class="px-2 py-0">
                    <v-col cols="12" lg="12"  class="px-1 py-0" >
                        <v-row>
                            <v-col cols="12" lg="3" class="px-1 py-0">
                                <BaseInput :outlined="true"  :clearable="false"  :label="$t('person_id')" v-model="data.PER_ID"></BaseInput>                                
                            </v-col>

                            <v-col cols="12" lg="3" class="px-1 py-0">
                                    <BaseDatePicker null v-model="data.ISSUE_DT" outlined  :label="$t('issue_date')"  ></BaseDatePicker>                                    
                            </v-col>

                            <v-col cols="12" lg="3" class="px-1 py-0">
                                    <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('place_id')"   :lstData="placeIdList" v-model="data.PLACE_PER_ID" 
                                                prepend-inner-icon="mdi-pencil-circle-outline" 
                                                @click:prepend-inner="commcodeDialog('HR0014', 'placeIdList')" > </BaseSelect>                                    
                            </v-col>

                            <v-col cols="12" lg="3" class="px-1 py-0">
                                        <BaseInput :outlined="true"  :clearable="false"  :label="$t('home_phone')" v-model="data.HOME_PHONE"></BaseInput>                                        
                            </v-col>
                        </v-row>
                    </v-col>    
                </v-row>

                <v-row class="px-2 py-2">
                    <v-col cols="12" lg="12"  class="px-1 py-0" >
                        <v-row>
                             <v-col cols="12" lg="9" class="px-1 py-0">
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('permanent_addr')" v-model="data.PERMANENT_ADDR"></BaseInput>                                    
                            </v-col>

                            <v-col cols="12" lg="3" class="px-1 py-0">                                    
                                    <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('province')"   :lstData="provinceList" v-model="data.PROVINCE_TYPE"
                                                prepend-inner-icon="mdi-pencil-circle-outline" 
                                                @click:prepend-inner="commcodeDialog('HR0021', 'provinceList')" > </BaseSelect>                                    
                            </v-col>
                        </v-row>
                    </v-col>    
                </v-row>

                 <v-row class="px-2 py-0">
                    <v-col cols="12" lg="12"  class="px-1 py-0" >
                        <v-row>
                            <v-col cols="12" lg="9" class="px-1 py-0">
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('current_addr')" v-model="data.PRESENT_ADDR"></BaseInput>                                    
                            </v-col>

                            <v-col cols="12" lg="3" class="px-1 py-0">                                 
                                    <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('n_country')"   :lstData="nCountryList" v-model="data.NCOUNTRY_TYPE"
                                                prepend-inner-icon="mdi-pencil-circle-outline" 
                                                @click:prepend-inner="commcodeDialog('HR0021', 'nCountryList')"> </BaseSelect>                                    
                            </v-col>
                        </v-row>
                    </v-col>    
                </v-row>


                 <v-row class="px-2 py-2">
                    <v-col cols="12" lg="12"  class="px-1 py-0" >
                        <v-row>
                            <v-col cols="12" lg="3" class="px-1 py-0">
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('height(m)')" v-model="data.HEIGHT"></BaseInput>                                    
                            </v-col>

                            <v-col cols="12" lg="3" class="px-1 py-0">
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('weight(kg')" v-model="data.WEIGHT"></BaseInput>                                    
                            </v-col>

                            <v-col cols="12" lg="3" class="px-1 py-0">
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('state_of_health')" v-model="data.HEALTH"></BaseInput>                                    
                            </v-col>

                            <v-col cols="12" lg="3" class="px-1 py-0">
                                    <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('marital_status')"   :lstData="maritalList" v-model="data.MARIAL_STATUS"> </BaseSelect>                                    
                            </v-col>  
                        </v-row>
                    </v-col>    
                </v-row>
            </v-col>
        </v-row> 

        <!-- =================================================EDUCATION================================================================== -->
        <!-- =================================================================================================================================-->


        <v-row no-gutters class='my-0 py-1' :class="!showEducation ? 'pb-2' : ''">
                <v-col cols='12' class='my-0 pb-0'>
                  <v-card-title class="subtitle-1 primary-gradient white--text py-1 mouse-hover"  @click="onDisplayTab('EDUCATION')" style="cursor: pointer;" >
                    <span>{{ $t('EDUCATION') }}</span>
                  </v-card-title>
                </v-col>
        </v-row>
        <span v-show="showEducation">
                <v-row class="px-6 py-1">
                <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('education')"   :lstData="eduList" v-model="data.EDU_TYPE" 
                                    prepend-inner-icon="mdi-pencil-circle-outline" 
                                    @click:prepend-inner="commcodeDialog('HR0011', 'eduList')"  > </BaseSelect>                        
                </v-col>
 
                <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :lstData="gradSchooltList" :label="$t('GRA_SCHOOL')" v-model="data.GRA_SCHOOL"></BaseSelect>                        
                </v-col>

                <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME"   :label="$t('major')" :lstData="majorList" v-model="data.MAJOR"></BaseSelect>                        
                </v-col>

                <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('result')"   :lstData="resultList" v-model="data.GRA_RESULT"
                                    prepend-inner-icon="mdi-pencil-circle-outline" 
                                    @click:prepend-inner="commcodeDialog('HR0147', 'resultList')" > </BaseSelect>                        
                </v-col>
                </v-row>

                <v-row class="px-6 py-1">
                <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseInput :outlined="true"  :clearable="false"  :label="$t('other_certificate')" v-model="data.OTHER_DEGREE"></BaseInput>                       
                </v-col>

                <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('foreign_language')"   :lstData="forLanguageList" v-model="data.LANG_TYPE"
                                    prepend-inner-icon="mdi-pencil-circle-outline" 
                                    @click:prepend-inner="commcodeDialog('HR0143', 'forLanguageList')"> </BaseSelect>                        
                </v-col>

                <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseSelect :outlined="true" item-value="CODE" item-text="NAME" :label="$t('language_certificate')"   :lstData="langCertList" v-model="data.LANG_RESULT"
                                    prepend-inner-icon="mdi-pencil-circle-outline" 
                                    @click:prepend-inner="commcodeDialog('HR0144', 'langCertList')"> </BaseSelect>                                        
                </v-col>

                <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseInput :outlined="true"  :clearable="false"  :label="$t('other_language')" v-model="data.OTHER_LANGUAGE"></BaseInput>                        
                </v-col>
                </v-row>
        </span>


        <!-- =================================================EXPERIENCES================================================================== -->
        <!-- =================================================================================================================================-->    


        <v-row no-gutters class='my-0 py-1' >
                <v-col cols='12' class='my-0 pb-0'>
                    <v-card-title class="subtitle-1 primary-gradient white--text py-1 mouse-hover" @click="onDisplayTab('EXPERIENCES')" style="cursor: pointer;">
                            <span>{{ $t('EXPERIENCES') }}</span>
                    </v-card-title>
                </v-col>
        </v-row>

        <span v-show="showExperience">
                <v-row class="px-6 py-1">
                    <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseInput :outlined="true"  :clearable="false"  :label="$t('old_company')" v-model="data.COMPANY_OLD"></BaseInput>                        
                    </v-col>

                    <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseInput :outlined="true"  :clearable="false"  :label="$t('old_position')" v-model="data.POS_OLD_TYPE"></BaseInput>                        
                    </v-col>

                    <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseInput number :outlined="true"  :clearable="false"  :label="$t('old_salary')" v-model="data.SALARY_OLD"></BaseInput>                       
                    </v-col>

                    <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseInput :outlined="true"  :clearable="false"  :label="$t('SENIOR')" v-model="data.SENIOR"></BaseInput>                        
                    </v-col>
                </v-row>

                <v-row class="px-6 py-1">
                    <v-col cols="12" lg="6"  class="px-1 py-0">
                        <BaseInput :outlined="true"  :clearable="false"  :label="$t('reason_left')" v-model="data.REASON_LEFT"></BaseInput>                        
                    </v-col>

                    <v-col cols="12" lg="6"  class="px-1 py-0">
                        <BaseInput :outlined="true"  :clearable="false"  :label="$t('computer_skill')" v-model="data.COMPUTER_SKILL"></BaseInput>                        
                    </v-col>
                </v-row>
        </span>

        
        <!-- =================================================APPLY================================================================== -->
        <!-- =================================================================================================================================-->                    

        <v-row no-gutters class='my-0 py-1' :class="!showApply ? 'pb-2' : ''" >
                        <v-col cols='12' class='my-0 pb-0' >
                        <v-card-title class="subtitle-1 primary-gradient white--text py-1 mouse-hover" @click="onDisplayTab('APPLY')" style="cursor: pointer;">
                            <span>{{ $t('APPLY') }}</span>
                        </v-card-title>
                        </v-col>
        </v-row>

        <span v-show="showApply">
                <v-row class="px-6 py-1">
                    <v-col cols="12" lg="3"  class="px-1 py-0">
                         <BaseInput :outlined="true"  :clearable="false"  :label="$t('recruitment_request')" v-model="data.RECRUIT_REQUEST"  @click='selectedRecReq'  :rules="validationRule.nameRules"></BaseInput>                        
                    </v-col>

                    <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList" v-model="data.REC_ORG_PK" > </BaseSelect>                        
                    </v-col>

                    <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('position')" :lstData="posList" v-model="data.REC_POS_TYPE" 
                                    prepend-inner-icon="mdi-pencil-circle-outline" 
                                    @click:prepend-inner="commcodeDialog('HR0008', 'posList')" > </BaseSelect>                        
                    </v-col>

                    <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('job')" :lstData="jobList" v-model="data.REC_JOB_TYPE" 
                                    prepend-inner-icon="mdi-pencil-circle-outline" 
                                    @click:prepend-inner="commcodeDialog('HR0010', 'jobList')"> </BaseSelect>                        
                    </v-col>
                </v-row>

                <v-row class="px-6 py-1">
                <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('EMP_TYPE')" :lstData="empTypeList" v-model="data.EMP_TYPE" 
                                    prepend-inner-icon="mdi-pencil-circle-outline" 
                                    @click:prepend-inner="commcodeDialog('HR0017', 'empTypeList')"> </BaseSelect>                       
                </v-col>

                    <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseInput number :outlined="true"  :clearable="false"  :label="$t('salary')" v-model="data.REC_SALARY"></BaseInput>                       
                    </v-col>

                    <v-col cols="12" lg="6"  class="px-1 py-0">
                        <BaseInput  :outlined="true"  :clearable="false"  :label="$t('other_request')" v-model="data.OTHER_REQUEST"></BaseInput>                        
                    </v-col>
                </v-row>
        </span>

        <!-- =================================================INTERVIEW================================================================== -->
        <!-- =================================================================================================================================-->


        <v-row no-gutters class='my-0 py-1' :class="!showInterview ? 'pb-2' : ''">
                <v-col cols='12' class='my-0 pb-0'>
                  <v-card-title class="subtitle-1 primary-gradient white--text py-1 mouse-hover" @click="onDisplayTab('INTERVIEW')" style="cursor: pointer;">
                    <span>{{ $t('INTERVIEW') }}</span>
                  </v-card-title>
                </v-col>
        </v-row>

        <span v-show="showInterview">

                <v-row class="px-6 py-1">
                    <v-col cols="12" lg="3" class="px-1 py-0">
                        <BaseDatePicker default v-model="data.CV_RECIEVE_DT" outlined  :label="$t('receive_date')"  ></BaseDatePicker>                        
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-0">
                        <v-row >
                            <v-col cols="12" lg="12" class="px-1 py-0">  
                                <v-row class="px-4 py-0">  
                                    <v-col cols="12" lg="10" class="px-1 py-0">
                                        <BaseInput :outlined="true" :clearable="false"  :label="$t('introduction_id')" v-model="data_extra.INTRODUCTION" @click='selectEmployee' readonly :rules="validationRule.nameRules"></BaseInput>                                        
                                    </v-col>
                                    <v-col cols="12" lg="2" class="px-1 py-0">
                                        <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')" 
                                                    @onclick="data_extra.INTRODUCTION = '';data.INT_ID = null;data.INT_NM = null; data.INT_PK=null;"  :disabled="isInProcessing" />                                        
                                    </v-col>
                                </v-row>    
                            </v-col>        
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-0">                        
                        <BaseDatePicker v-model="data.EXPIRY_DT" outlined  :label="$t('expire_date')"  ></BaseDatePicker>
                    </v-col>

                    <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('full_profile')" :lstData="fullprofileList" v-model="data.INF_FULL_YN" > </BaseSelect>                        
                    </v-col>
                </v-row>

                <v-row class="px-6 py-1">
                    <v-col cols="12" lg="3"  class="px-1 py-0">                        
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('minus_profile')" :lstData="minusprofileList" v-model="data.PRO_MINUS_NM" 
                                    prepend-inner-icon="mdi-pencil-circle-outline" 
                                    @click:prepend-inner="commcodeDialog('HR0162', 'minusprofileList')" > </BaseSelect>
                    </v-col>

                    <v-col cols="12" lg="9" class="px-1 py-0">
                        <BaseInput number :outlined="true"  :clearable="false"  :label="$t('note')" v-model="data.INF_NOTE"></BaseInput>                        
                    </v-col>
                </v-row>

                <v-row class="px-6 py-1">
                    <v-col cols="12" lg="3"  class="px-1 py-0">
                        <v-row>
                            <v-col cols="12" lg="12"  class="px-1 py-0">
                                <v-row class="px-4 py-0">
                                    <v-col cols="12" lg="6"  class="px-1 py-0">
                                        <BaseDatePicker v-model="data.INTERVIEW_DT1" outlined  :label="$t('interview_dt1')"  ></BaseDatePicker>                                        
                                    </v-col>
                                    <v-col cols="12" lg="6" class="px-1 py-0">
                                        <BaseInput number :outlined="true"  :clearable="false"  :label="$t('hour_1')" v-model="data.ITV1_HOURS"></BaseInput>                                        
                                    </v-col>
                                </v-row>
                            </v-col>
                        </v-row>
                    </v-col>

                
                    <v-col cols="12" lg="3" class="px-1 py-0">
                        <v-row >
                            <v-col cols="12" lg="12" class="px-1 py-0">  
                                <v-row class="px-4 py-0">  
                                    <v-col cols="12" lg="10" class="px-1 py-0">
                                        <BaseInput :outlined="true" :clearable="false"  :label="$t('interview_1')" v-model="data_extra.INTERVIEW_1" @click='selectedInter1' readonly :rules="validationRule.nameRules"></BaseInput>                                       
                                    </v-col>
                                    <v-col cols="12" lg="2" class="px-1 py-0">
                                        <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')"  @onclick="data_extra.INTERVIEW_1 = ''; data_extra.INTERVIEW_1_ID = '';data.INTERVIEW_1_NAME = '';data.INTERVIEWER1_PK=null;"  :disabled="isInProcessing" />                                        
                                    </v-col>
                                </v-row>    
                            </v-col>        
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('result_t1')" :lstData="resultList1" v-model="data.RESULT_T1" > </BaseSelect>                        
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-0">
                        <BaseInput  :outlined="true"  :clearable="false"  :label="$t('remark_1')" v-model="data.REMARK_1"></BaseInput>                        
                    </v-col>
                </v-row>

                <v-row class="px-6 py-1">
                    <v-col cols="12" lg="3"  class="px-1 py-0">
                        <v-row>
                            <v-col cols="12" lg="12"  class="px-1 py-0">
                                <v-row class="px-4 py-0">
                                    <v-col cols="12" lg="6"  class="px-1 py-0">
                                        <BaseDatePicker v-model="data.INTERVIEW_DT2" outlined  :label="$t('interview_dt2')"  ></BaseDatePicker>                                       
                                    </v-col>
                                    <v-col cols="12" lg="6" class="px-1 py-0">
                                        <BaseInput number :outlined="true"  :clearable="false"  :label="$t('hour_2')" v-model="data.ITV2_HOURS"></BaseInput>                                        
                                    </v-col>
                                </v-row>
                            </v-col>
                        </v-row>
                    </v-col>

                
                    <v-col cols="12" lg="3" class="px-1 py-0">
                        <v-row >
                            <v-col cols="12" lg="12" class="px-1 py-0">  
                                <v-row class="px-4 py-0">  
                                    <v-col cols="12" lg="10" class="px-1 py-0">
                                        <BaseInput :outlined="true" :clearable="false"  :label="$t('interview_2')" v-model="data_extra.INTERVIEW_2" @click='selectedInter2' readonly :rules="validationRule.nameRules"></BaseInput>                                        
                                    </v-col>
                                    <v-col cols="12" lg="2" class="px-1 py-0">
                                        <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')"  @onclick="data_extra.INTERVIEW_2 = '';data_extra.INTERVIEW_2_ID = '';data.INTERVIEW_2_NAME = ''; data.INTERVIEWER2_PK=null;"  :disabled="isInProcessing" />                                        
                                    </v-col>
                                </v-row>    
                            </v-col>        
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('result_t2')" :lstData="resultList2" v-model="data.RESULT_T2" > </BaseSelect>                        
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-0">
                        <BaseInput  :outlined="true"  :clearable="false"  :label="$t('remark_2')" v-model="data.REMARK_2"></BaseInput>                        
                    </v-col>
                </v-row>

                <v-row class="px-6 py-1">
                    <v-col cols="12" lg="3"  class="px-1 py-0">
                        <v-row>
                            <v-col cols="12" lg="12"  class="px-1 py-0">
                                <v-row class="px-4 py-0">
                                    <v-col cols="12" lg="6"  class="px-1 py-0">
                                        <BaseDatePicker v-model="data.INTERVIEW_DT3" outlined  :label="$t('interview_dt3')"  ></BaseDatePicker>                                        
                                    </v-col>
                                    <v-col cols="12" lg="6" class="px-1 py-0">
                                        <BaseInput number :outlined="true"  :clearable="false"  :label="$t('hour_3')" v-model="data.ITV3_HOURS"></BaseInput>                                        
                                    </v-col>
                                </v-row>
                            </v-col>
                        </v-row>
                    </v-col>
                
                    <v-col cols="12" lg="3" class="px-1 py-0">
                        <v-row >
                            <v-col cols="12" lg="12" class="px-1 py-0">  
                                <v-row class="px-4 py-0">  
                                    <v-col cols="12" lg="10" class="px-1 py-0">
                                        <BaseInput :outlined="true" :clearable="false"  :label="$t('interview_3')" v-model="data_extra.INTERVIEW_3" @click='selectedInter3' readonly  :rules="validationRule.nameRules"></BaseInput>                                        
                                    </v-col>
                                    <v-col cols="12" lg="2" class="px-1 py-0">
                                        <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')"  @onclick="data_extra.INTERVIEW_3 = '';data_extra.INTERVIEW_3_ID = ''; data.INTERVIEW_3_NAME = '';data.INTERVIEWER3_PK=null;"  :disabled="isInProcessing" />                                        
                                    </v-col>
                                </v-row>    
                            </v-col>        
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('result_3')" :lstData="resultList3" v-model="data.RESULT_T3" > </BaseSelect>                        
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-0">
                        <BaseInput  :outlined="true"  :clearable="false"  :label="$t('remark_3')" v-model="data.REMARK_3"></BaseInput>                        
                    </v-col>
                </v-row>

                <v-row class="px-6 py-1">
                    <v-col cols="12" lg="3"  class="px-1 py-0">
                        <v-row>
                            <v-col cols="12" lg="12"  class="px-1 py-0">
                                <v-row class="px-4 py-0">
                                    <v-col cols="12" lg="6"  class="px-1 py-0">
                                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('pass_result')" :lstData="resultList4" v-model="data.PASS_YN" > </BaseSelect>                                        
                                    </v-col>
                                    <v-col cols="12" lg="6"  class="px-1 py-0">
                                        <BaseDatePicker v-model="data.PASS_DT" outlined  :label="$t('pass_date')"  ></BaseDatePicker>                                        
                                    </v-col>
                                </v-row>
                            </v-col>
                        </v-row>
                    </v-col>

             
                <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseDatePicker v-model="data.WORKING_DT" outlined  :label="$t('start_working')"  ></BaseDatePicker>                        
                    </v-col>

                    <v-col cols="12" lg="3"  class="px-1 py-0">
                        <BaseDatePicker v-model="data.RETURN_PRO_DT" outlined  :label="$t('return_profile_dt')"  ></BaseDatePicker>                        
                    </v-col>

                    <v-col cols="12" lg="3" class="px-1 py-0">
                        <BaseInput number :outlined="true"  :clearable="false"  :label="$t('reason_return')" v-model="data.REASON_RETURN"></BaseInput>                        
                    </v-col>
                </v-row>
        </span>
    
    </v-form>
   
   <action-confirm v-if="actionDialog" @onCloseDialog="actionDialog = false" @onConfirm="onProcess" :action='actionProcess'></action-confirm>




        <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" 
                            @callBack="onReturnEmp" :multiSelectMode="false"></employee-dialog>

        <employee-dialog ref="employeeDialog1" @closeEmployeeDialog="employeeDialog1 = false" 
                            @callBack="onReturnInterview1" :multiSelectMode="false"></employee-dialog>     

        <employee-dialog ref="employeeDialog2" @closeEmployeeDialog="employeeDialog2 = false" 
                            @callBack="onReturnInterview2" :multiSelectMode="false"></employee-dialog>    

        <employee-dialog ref="employeeDialog3" @closeEmployeeDialog="employeeDialog3 = false" 
                            @callBack="onReturnInterview3" :multiSelectMode="false"></employee-dialog>  

        <recruitment-request-dialog ref="recreqDialog3" @closeEmployeeDialog="recreqDialog3 = false" 
                            @callBack="onReturnRecReq" :multiSelectMode="false"></recruitment-request-dialog>  

        <search-emp-rec-dialog ref="searchemprecDialog" @closeEmployeeDialog="searchemprecDialog = false" 
                            @callBack="onReturnEmpRec" :multiSelectMode="false"></search-emp-rec-dialog>                      

        <CommCodeModify ref="commcodemodify" :tco_company_pk="dataOrgCompany" :parent_code="parentCodeModify" @callback="commcodeCallback"></CommCodeModify>                                                   

   
    </v-container>  
</template> 






<script>

  import moment from "moment";
  import 'sweetalert2/src/sweetalert2.scss'
  import Swal from 'sweetalert2/dist/sweetalert2.js'
  import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
  import CommCodeModify from '@/components/dialog/CommonCodeModifyDialog';
  import RecruitmentRequestDialog from '@/components/part/15/10/1510020_hr_recruitment_request_dialog.vue';
  import SearchEmpRecDialog from '@/components/part/15/10/1510010_hr_search_emp_rec_dialog.vue';

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
         'employee-dialog': EmployeeDialog,
         'recruitment-request-dialog':RecruitmentRequestDialog,
         'search-emp-rec-dialog':SearchEmpRecDialog,
          CommCodeModify
     },

    data: () => ({
        
        isInProcessing: false,

        showEducation: false,
        showExperience:false,
        showApply:false,
        showInterview:false,

        parentCodeModify:null,
        objListModify: null,

        dataOrgCompany:null,

        companyList: [],
        selectedCompany:0,

        actionDialog:false,
        actionProcess:'',
        formIsValid: undefined,   

        pk:0,
        data:null,
        params: null,

        data_extra:null,
        params_extra: null,

        selectedPhoto:'',

        selectedFullname:'',
        selectedPersonID:'',
        selectedIssuedate:'',
        selectedEmail:'',
        selectedHandphone:'',
        selectedHomephone:'',
        selectedPermanentAddr:'',
        selectedCurrentAddr:'',
        selectedHeight:'',
        selectedWeight:'',

        selectedNation:'01',
        nationList:[],

        selectedGender:'',
        genderList:[],

        selectedEthnic:'02',
        ethnicList:[],

        selectedBirthdate:'',
        selectedBirthplace:'',
        birthplaceList:[],

        selectedPlaceId:'',
        placeIdList:[],

        selectedProvince:'',
        provinceList:[],

        nCountryList:[],
        selectedNCountry:'',

        maritalList:[],
        selectedMarital:'',

        eduList:[],
        selectedEdu:'',

        gradSchooltList:[],
        selectedGraSchool:'',
        majorList:[],
        selectedMajor:'',

        resultList:[],
        selectedResult:'',

        selectedCert:'',

        forLanguageList:[],
        selectedforLanguage:'',

        selectedLangCert:'',
        langCertList:[],

        selectedOtherLang:'',
        selectedOldComp:'',
        selectedOldPos:'',
        selectedOldSal:'',
        selectedSenior:'',
        selectedReasonLeft:'',
        selectedComputerSkill:'',

        selectedRecruit:'',

        orgList:[],
        selectedOrg:'',

        posList:[],
        selectedPos:'',

        jobList:[],
        selectedJob:'',

        empTypeList:[],
        selectedempType:'',

        selectedSal:'',
        selectedOtherRequest:'',
        selectedReceiveDt:'',
        selectedExpireDt:'',

        selectedEmp: '',
        selectedEmpID: '',
        selectedEmpName: '',
        selectedEmpPK: null,

        selectedInterview1: '',
        selectedInterview1ID: '',
        selectedInterview1Name: '',
        selectedInterview1PK: null,

        selectedInterview2: '',
        selectedInterview2ID: '',
        selectedInterview2Name: '',
        selectedInterview2PK: null,

        selectedInterview3: '',
        selectedInterview3ID: '',
        selectedInterview3Name: '',
        selectedInterview3PK: null,

       fullprofileList:[],
       selectedFullProfile:'',

       minusprofileList:[],
       selectedMinusProfile:'',
       selectedNote:'',
       
       
       selectedInterDt1:'',
       selectedHour1:'',
       selectedInterview1:'',
       selectedInterviewPK1:null,
       resultList1:[],
       selectedResult1:'',
       selectedRemark1:'',

       selectedInterDt2:'',
       selectedHour2:'',
       selectedInterview2:'',
       selectedInterviewPK2:null,
       resultList2:[],
       selectedResult2:'',
       selectedRemark2:'',

       selectedInterDt3:'',
       selectedHour3:'',
       selectedInterview3:'',
       selectedInterviewPK3:null,
       resultList3:[],
       selectedResult3:'',
       selectedRemark3:'',

       resultList4:[],
       selectedResult4:'',
       selectedPassDt:'',
       selectedStartWork:'',
       selectedReturnProfileDt:'',
       selectedReasonReturn:'',

     
    }),

    async created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.dataOrgCompany = this.user.TCO_COMPANY_PK;
        await this.initOject();
        await this.getOrgList() ;
        await this.prepareCommonData();
        await this.setDefaultData();
        
    },



    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 220 }
    },



    mounted() {

    },

    watch:{
        
     
    },


    methods: {

        async initOject(){

        this.params = [ 
          "_rowstatus", "PK","REC_ID","REC_NM","SEX", "NATION","PHOTO_PK" ,"BIRTH_DT","BIRTH_PLACE","ETHNIC_TYPE", 
		  "PER_ID", "ISSUE_DT", "PLACE_PER_ID","PERMANENT_ADDR","HOME_PHONE","PRESENT_ADDR","HAND_PHONE", "EMAIL", "OTHER_CONTACT",
		  "EDU_TYPE","GRA_SCHOOL","GRA_RESULT","OTHER_DEGREE","LANG_TYPE","LANG_RESULT","OTHER_LANGUAGE",
		  "COMPUTER_SKILL","REASON_LEFT","REC_ORG_PK","REC_POS_TYPE","REC_JOB_TYPE","REC_SALARY","OTHER_REQUEST", "CV_RECIEVE_DT",
		  "INT_PK","INT_ID","INT_NM","EXPIRY_DT","THR_REC_REQUEST_DT_PK","INF_FULL_YN","INF_NOTE",
		  "INTERVIEW_DT1","RESULT_T1","REMARK_1","INTERVIEW_DT2","RESULT_T2","REMARK_2", "INTERVIEW_DT3","RESULT_T3","REMARK_3",
		   "PASS_YN","WORKING_DT","SENIOR","MAJOR","RECRUIT_REQUEST", "HEIGHT","WEIGHT","HEALTH","MARIAL_STATUS", 
		   "EMP_TYPE", "INTERVIEW_1_NAME","INTERVIEW_2_NAME","INTERVIEW_3_NAME", "INTERVIEWER1_PK", "INTERVIEWER2_PK", "INTERVIEWER3_PK", 
		  "PROVINCE_TYPE","NCOUNTRY_TYPE",  "COMPANY_OLD", "POS_OLD_TYPE","SALARY_OLD","PRO_MINUS_NM","PRO_MINUS_CODE",
		  "ITV1_HOURS","ITV2_HOURS","ITV3_HOURS","RETURN_PRO_DT","REASON_RETURN","PASS_DT",
        ] ;				
 
        
        this.params_extra = [ 
         "INTRODUCTION", "INTERVIEW_1","INTERVIEW_1_ID", "INTERVIEW_2","INTERVIEW_2_ID", "INTERVIEW_3","INTERVIEW_3_ID"   
        ] ;	
        

        this.data = this._initObject(this.params);
        this.data_extra = this._initObject(this.params_extra);
        
      },

      async setDefaultData(){
        this.data.PK = null;
        this.data.NATION = "01";
        this.data.ETHNIC_TYPE="02";


      },

    commcodeDialog(parent, objList){
        this.parentCodeModify =  parent;
        this.objListModify = objList;
        this.$refs.commcodemodify.dialogIsShow = true;
      },

     async commcodeCallback(data, flagModify){
        if(flagModify) {
          this[this.objListModify] =  await this._getCommonCode(this.parentCodeModify, this.dataOrgCompany);
        }
      },  

    async prepareCommonData(){
           
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            let parentCodes = ["HR0009","HR0007","HR0015","HR0021","HR0235","HR0011","HR0147","HR0143" 
            ,"HR0144","HR0008","HR0010","HR0017","HR0162","HR0159" ,"HR0146", "HR0148" ] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany );

            this.nationList = listCommonCode[0];
            this.nationList.unshift({ CODE:'', NAME:this.$t("") });

            this.genderList = listCommonCode[1];
            this.genderList.unshift({ CODE:'', NAME:this.$t("") });

            this.ethnicList = listCommonCode[2];
            this.ethnicList.unshift({ CODE:'', NAME:this.$t("") });

            this.birthplaceList = listCommonCode[3];
            this.birthplaceList.unshift({ CODE:'', NAME:this.$t("") });

            this.placeIdList = listCommonCode[3];
            this.placeIdList.unshift({ CODE:'', NAME:this.$t("") });

            this.provinceList = listCommonCode[3];
            this.provinceList.unshift({ CODE:'', NAME:this.$t("") });

            this.nCountryList = listCommonCode[3];
            this.nCountryList.unshift({ CODE:'', NAME:this.$t("") });

            this.maritalList = listCommonCode[4];
            this.maritalList.unshift({ CODE:'', NAME:this.$t("") });

            this.eduList = listCommonCode[5];
            this.eduList.unshift({ CODE:'', NAME:this.$t("") });

            this.resultList = listCommonCode[6];
            this.resultList.unshift({ CODE:'', NAME:this.$t("") });

            this.forLanguageList = listCommonCode[7];
            this.forLanguageList.unshift({ CODE:'', NAME:this.$t("") });

            this.langCertList = listCommonCode[8];
            this.langCertList.unshift({ CODE:'', NAME:this.$t("") });

            this.posList = listCommonCode[9];
            this.posList.unshift({ CODE:'', NAME:this.$t("") });

            this.jobList = listCommonCode[10];
            this.jobList.unshift({ CODE:'', NAME:this.$t("") });

            this.empTypeList = listCommonCode[11];
            this.empTypeList.unshift({ CODE:'', NAME:this.$t("") });

            this.fullprofileList.unshift({ CODE:'', NAME:this.$t("") });
            this.fullprofileList.unshift({ CODE:'N', NAME:this.$t("NO") });
            this.fullprofileList.unshift({ CODE:'Y', NAME:this.$t("YES") });

            this.minusprofileList = listCommonCode[12];
            this.minusprofileList.unshift({ CODE:'', NAME:this.$t("") });

            this.resultList1 = listCommonCode[13];
            this.resultList2 = listCommonCode[13];
            this.resultList3 = listCommonCode[13];
            this.resultList4 = listCommonCode[13];

            this.gradSchooltList = listCommonCode[14];
            this.majorList = listCommonCode[15];
            
          

        },

        async getOrgList() 
        {
            this.orgList = await this._getOrgByUser(this.user.PK);
            this.orgList.push({ PK:'', TEXT:this.$t("") });
            this.selectedOrg = this.orgList.length > 0 ?  this.orgList[0].PK : this.selectedOrg;
           
        },

        onPopup(){
            this.$refs.searchemprecDialog.dialogIsShow = true;
        },

        async onReturnEmpRec (data1){
            if (!!!data1) return;
            if (!Array.isArray(data1)) {
                this.data.PK = data1.PK;
                if(this.data.PK>0){
                        await this.getRecruit();
                    }
            } else {
                data1 = data1[0];
                this.data.PK = data1.PK;
                if(this.data.PK>0){
                        await this.getRecruit();
                    }
            }
        },


        selectEmployee() {
            this.$refs.employeeDialog.dialogIsShow = true;
        },

        onReturnEmp(data1) {
            if (!!!data1) return;

            if (!Array.isArray(data1)) {
                
                this.data_extra.INTRODUCTION= data1.EMP_ID + " - " + data1.FULL_NAME;
                this.data.INT_ID = data1.EMP_ID;
                this.data.INT_NM = data1.FULL_NAME;
                this.data.INT_PK = data1.PK;
            } else {
                data1 = data1[0];

                this.data_extra.INTRODUCTION= data1.EMP_ID + " - " + data1.FULL_NAME;
                this.data.INT_ID = data1.EMP_ID;
                this.data.INT_NM = data1.FULL_NAME;
                this.data.INT_PK = data1.PK;
            }
        },


        selectedInter1(){
            this.$refs.employeeDialog1.dialogIsShow = true;
        },

        onReturnInterview1(data2) {
            if (!!!data2) return;

            if (!Array.isArray(data2)) {
                
                this.data_extra.INTERVIEW_1= data2.EMP_ID + " - " + data2.FULL_NAME;
                this.data_extra.INTERVIEW_1_ID = data2.EMP_ID;
                this.data.INTERVIEW_1_NAME = data2.FULL_NAME;
                this.data.INTERVIEWER1_PK = data2.PK;
            } else {
                data2 = data2[0];

                this.data_extra.INTERVIEW_1= data2.EMP_ID + " - " + data2.FULL_NAME;
                this.data_extra.INTERVIEW_1_ID = data2.EMP_ID;
                this.data.INTERVIEW_1_NAME = data2.FULL_NAME;
                this.data.INTERVIEWER1_PK = data2.PK;
            }
        },


        selectedInter2(){
            this.$refs.employeeDialog2.dialogIsShow = true;
        },

        onReturnInterview2(data3) {
            if (!!!data3) return;

            if (!Array.isArray(data3)) {
               
                this.data_extra.INTERVIEW_2= data3.EMP_ID + " - " + data3.FULL_NAME;
                this.data_extra.INTERVIEW_2_ID = data3.EMP_ID;
                this.data.INTERVIEW_2_NAME = data3.FULL_NAME;
                this.data.INTERVIEWER2_PK = data3.PK;
            } else {
                data3 = data3[0];

                this.data_extra.INTERVIEW_2= data3.EMP_ID + " - " + data3.FULL_NAME;
                this.data_extra.INTERVIEW_2_ID = data3.EMP_ID;
                this.data.INTERVIEW_2_NAME = data3.FULL_NAME;
                this.data.INTERVIEWER2_PK = data3.PK;
            }
        },


        selectedInter3(){
            this.$refs.employeeDialog3.dialogIsShow = true;
        },

        onReturnInterview3(data4) {
            if (!!!data4) return;

            if (!Array.isArray(data4)) {
                this.data_extra.INTERVIEW_3= data4.EMP_ID + " - " + data4.FULL_NAME;
                this.data_extra.INTERVIEW_3_ID = data4.EMP_ID;
                this.data.INTERVIEW_3_NAME = data4.FULL_NAME;
                this.data.INTERVIEWER3_PK = data4.PK;
            } else {
                data4 = data4[0];

                this.data_extra.INTERVIEW_3= data4.EMP_ID + " - " + data4.FULL_NAME;
                this.data_extra.INTERVIEW_3_ID = data4.EMP_ID;
                this.data.INTERVIEW_3_NAME = data4.FULL_NAME;
                this.data.INTERVIEWER3_PK = data4.PK;
            }
        },


    selectedRecReq(){
            this.$refs.recreqDialog3.dialogIsShow = true;
        },

    onReturnRecReq(data4) {
            if (!!!data4) return;

            if (!Array.isArray(data4)) {
                this.data.RECRUIT_REQUEST = data4.APP_NO;
                this.data.THR_REC_REQUEST_DT_PK = data4.PK;
                this.data.REC_ORG_PK= data4.TCO_ORG_PK;
                this.data.REC_POS_TYPE = data4.POS_TYPE;
                
            } else {
                data4 = data4[0];

                this.data.RECRUIT_REQUEST = data4.APP_NO;
                this.data.THR_REC_REQUEST_DT_PK = data4.PK;
                this.data.REC_ORG_PK= data4.TCO_ORG_PK;
                this.data.REC_POS_TYPE = data4.POS_TYPE;
                
            }
        },



         //display tab
    onDisplayTab(obj){
        switch(obj){
          case "EDUCATION":  {  this.showEducation  = !this.showEducation; break; }
          case "EXPERIENCES":  {  this.showExperience  = !this.showExperience; break; }
          case "APPLY":  {  this.showApply  = !this.showApply; break; }
          case "INTERVIEW":  {  this.showInterview  = !this.showInterview; break; }
        }
      },


    async onProcessConfirm(action){

        this.actionProcess = action;
        //this.actionDialog = true;

        let promise = Swal.fire({
            icon: 'question',
            title: this.$t(`do_you_want_to_${action.toLowerCase()}`) ,
            showCancelButton: true,
            confirmButtonText: this.$t("yes"),
            cancelButtonText: this.$t("no")
        }).then((result) => {
            if (result.isConfirmed) {
              this.onProcess();
            } 
        });

        await promise;
        
      },

       
       
     onProcess(){

        if(this.actionProcess === 'RESET')
        {
          this.onReset();
        }

        if(this.actionProcess === 'SAVE')
        {
          this.onSave();
        }

        if(this.actionProcess === 'DELETE')
        {
          this.data._rowstatus ='d';
          this.onSave();
        }

      },


    onReset(){
        this.initOject();
        this.setDefaultData(); 
      },


     async onSave(){

        if(this.$refs.entryForm.validate()  ) 
        {

          let savedPhoto = await this.$refs.photo.Save();
          this.formIsValid = true;

          if(this.data._rowstatus !=='i' && this.data._rowstatus !=='d'){
            this.data._rowstatus = 'u';
          }

          let _status = this.data._rowstatus+"";
          
          
          const dso = {
            type: 'control',
            selpro: 'HR_1510010_SEL_REC_EMP',
            updpro: 'HR_1510010_UPD_REC_EMP',
            para: [this.data.PK],
            elname: this.params,
            data: this.data,
          }

          const result = await this._dsoCall(dso, 'update', true)
          if(result) {
            this.data = result;

            //////  default value
            if(_status === 'd') {
              this.onReset();
            }

          }
          else {
            this.showNotification("danger", this.$t("error_occurs"), '');
          }

        }
        else
            {
            this.formIsValid = false;
            this.showNotification("danger", this.$t("please_input_data"), '');
            }
      },


      async onSearchREC_ID(){
                 
                
                let dsoREC_ID =  {type: 'grid', selpro: 'hr_sel_1510010_recruit_pk', para: [this.data.REC_ID] };
                let result = await this._dsoCall(dsoREC_ID, 'select', false);

                 if(result) {
                    this.data.PK = result[0].PK;

                    if(this.data.PK>0){
                        await this.getRecruit();
                    } else {
                        this.onReset();
                        this.setDefaultData();
                        this.showNotification("danger", this.$t("dont_have_rec_id"), '');
                    }
                    } else {
                    this.showNotification("danger", this.$t("dont_have_rec_id"), '');
                    }
            },


    
    async getRecruit(){
        const dso = {
          type: 'control',
          selpro: 'HR_1510010_SEL_REC_EMP',
          para: [this.data.PK]
        }

        const result = await this._dsoCall(dso, 'select', false)
        if(result) {
          this.data = result;
          this.data_extra.INTRODUCTION = this.data.INT_ID + " - " + this.data.INT_NM;
          this.data_extra.INTERVIEW_1 = this.data.INTERVIEW_1_NAME;
          this.data_extra.INTERVIEW_2 = this.data.INTERVIEW_2_NAME;
          this.data_extra.INTERVIEW_3 = this.data.INTERVIEW_3_NAME;
        } 

      },

    }
  }
</script>
