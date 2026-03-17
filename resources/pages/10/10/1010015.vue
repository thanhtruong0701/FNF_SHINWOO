<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-card >
      <v-row no-gutters class="px-2 py-2">
          <BaseButton btn_type="default" icon_type="hide_search_panel" :btn_text="$t('hide_search_panel')" v-if="search_yn" mdi-icon="mdi-backburger" @onclick="openSearch" />
          <BaseButton btn_type="default" icon_type="show_search_panel" :btn_text="$t('show_search_panel')"   v-else mdi-icon="mdi-forwardburger" @onclick="openSearch" />
          <v-spacer></v-spacer>
          <BaseButton btn_type="default" icon_type="reset" :btn_text="$t('reset')"  @onclick="onProcessConfirm('RESET', onReset)" v-bind:disabled.sync="isProcessing" />
          <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')"  @onclick="onProcessConfirm('SAVE', onSave)" v-bind:disabled.sync="isProcessing" />
          <BaseButton btn_type="default" icon_type="delete" :btn_text="$t('delete')"  @onclick="onProcessConfirm('DELETE', onDelete)" v-bind:disabled.sync="isProcessing" />
      </v-row>
    </v-card>
    
    <v-form lazy-validation ref="entryForm" v-model="formIsValid" class="mx-2 my-2">
      <v-row no-gutters >
        <v-col cols='12' lg='3' v-show='search_yn'>
          <v-card  height="100%" class='mx-1 px-1' color="#def6ff"  >
            <v-row no-gutters>
              <v-col cols='12' class="py-1">
                <BaseSelect :label="$t('biz_place')" multiple v-model="selectedBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" outlined/>
              </v-col>
              <v-col cols='12' class="py-1">
                <BaseSelect :outlined="true" null item-value="PK" item-text="TEXT" :label="$t('org')" :lstData="orgListDisplay" v-model="selectedORG" 
                  prepend-inner-icon="mdi-microsoft-xbox-controller-menu" @click:prepend-inner="openOrgList"
                > </BaseSelect>
              </v-col>
              <v-col cols='12' class="py-1">
                <BaseInput :clearable="false" :outlined="true" :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch"  ></BaseInput>
              </v-col>
            </v-row>
            <BaseGridView :headertype="1" ref='idGrid'  :height="500" :header="header1" @cellClick="selectedEmp"  ></BaseGridView>
          </v-card>
        </v-col>
        <v-col cols='12' :lg="search_yn ? 9 : 12">
          <v-row no-gutters>
            <v-col cols='12' lg='3' align='center' class="px-1 py-1">
              <BasePhoto v-model="data.PHOTO_PK" ref="photo"></BasePhoto>
            </v-col>
            <v-col cols='12' lg='9' class="px-0 py-0">
              <v-row no-gutters>
                <v-col md="4"  class="px-1 py-1">
                  <BaseSelect :label="$t('biz_place')" null v-model="data.TCO_BUSPLACE_PK" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" outlined :rules="validationRule.selectRules"/>
                </v-col>
                <v-col md="4"  class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="PK" item-text="TEXT" :label="$t('org')" :lstData="orgListFormDisplay" v-model="data.TCO_ORG_PK" :rules="validationRule.selectRules"
                    prepend-inner-icon="mdi-microsoft-xbox-controller-menu" @click:prepend-inner="openOrgListForm"
                  > </BaseSelect>
                </v-col>
                <v-col md="4"  class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="PK" item-text="TEXT" :label="$t('work_group')"   :lstData="wgList" v-model="data.THR_WG_PK" :rules="validationRule.selectRules"></BaseSelect>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col cols='12' md='4' class='px-0 py-0'>
                  <v-row no-gutters align="center">
                    <v-col cols='12' md="1" class="px-1 py-1">
                      <v-badge  offset-x='55'  color="green" :content="$t('by_hand')" style="font-size: 0.35rem">
                        <BaseCheckbox  v-model="data.ID_BY_HAND"   color="red darken-3" true-value="Y" false-value="N"></BaseCheckbox>
                      </v-badge>
                    </v-col>
                    <v-col cols='12' md="6" class="px-1 py-1">
                      <BaseInput :clearable="false" outlined  :label="$t('emp_id')" v-model="data.EMP_ID" :rules="data.ID_BY_HAND ? ( data.ID_BY_HAND !=='Y' ? [] : validationRule.nameRules  ) : validationRule.nameRules" @keyPressEnter="getEmployeePk"></BaseInput>
                    </v-col>
                    <v-col cols='12' md="5" class="px-1 py-1">
                      <BaseInput :clearable="false" outlined  :label="$t('id_num')" v-model="data.ID_NUM" ></BaseInput>
                    </v-col>
                  </v-row>
                </v-col>
                <v-col cols='12' lg='4' class='px-0 py-0'>
                  <v-row  no-gutters>
                    <v-col cols='12' lg='6' class="px-1 py-1">
                      <BaseDatePicker :clearable="false" :outlined="true"      :label="$t('join_dt')" v-model="data.JOIN_DT" default :rules="validationRule.nameRules"></BaseDatePicker>
                    </v-col>
                    <v-col cols='12' lg='6' class="px-1 py-1">
                      <BaseDatePicker :outlined="true" :isClearable="true"      :label="$t('left_dt')" v-model="data.LEFT_DT" null></BaseDatePicker>
                    </v-col>
                  </v-row>
                </v-col>
                <v-col cols='12' lg='4' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('resign_type')"   :lstData="resignList" v-model="data.RESIGN_TYPE" :rules="data.LEFT_DT ? validationRule.nameRules : []"
                    prepend-inner-icon="mdi-pencil-circle-outline" @click:prepend-inner="commcodeDialog('HR0004', 'resignList')" 
                  ></BaseSelect>
                </v-col>
              </v-row>

              <v-row no-gutters>
                <v-col cols='12' lg='4' class="px-1 py-1">
                  <BaseInput :clearable="false" outlined  :label="$t('full_name')" v-model="data.FULL_NAME" :rules="validationRule.nameRules"></BaseInput>
                </v-col>
                <v-col cols='12' lg='4' class="px-0 py-0">
                  <v-row  no-gutters>
                    <v-col cols='12' lg='6' class="px-1 py-1">
                      <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('job_type')"   :lstData="jobList" v-model="data.JOB_TYPE" 
                        prepend-inner-icon="mdi-pencil-circle-outline" @click:prepend-inner="commcodeDialog('HR0010', 'jobList')" 
                      ></BaseSelect>
                    </v-col>
                    <v-col cols='12' lg='6' class="px-1 py-1">
                      <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('pos_type')"   :lstData="posList" v-model="data.POS_TYPE" :rules="validationRule.selectRules"
                        prepend-inner-icon="mdi-pencil-circle-outline" @click:prepend-inner="commcodeDialog('HR0008', 'posList')" 
                      ></BaseSelect>
                    </v-col>
                  </v-row>
                </v-col>
                <v-col cols='12' lg='4' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('emp_type')"   :lstData="empTypeList" v-model="data.EMPLOYEE_TYPE" :rules="validationRule.selectRules"> </BaseSelect>
                </v-col>
              </v-row>
              
              <v-row no-gutters>
                <BaseInput :clearable="false" outlined  :label="$t('permanent_addr')" v-model="data.PERMANENT_ADDR" class="px-1 py-1 w-100"></BaseInput>
              </v-row>

              <v-row no-gutters >
                <BaseInput :clearable="false" outlined  :label="$t('present_addr')" v-model="data.PRESENT_ADDR" class="px-1 py-1 w-100" ></BaseInput>
              </v-row>
            </v-col>
        </v-row>

        <BaseTabs>
          <BaseTab :name="$t('expand1')">
            <v-row no-gutters class='my-0 py-1' :class="!showPersonal ? 'pb-2' : ''" >
              <v-col cols='12' class='my-0 pb-0'>
                <v-card-title class="subtitle-1 primary-gradient white--text py-1 mouse-hover" @click="onDisplayTab('PERSONAL')" style="cursor: pointer;">
                  <span>{{ $t('personal') }}</span>
                </v-card-title>
              </v-col>
            </v-row>

            <!-- =================================================PERSONAL INFO================================================================== -->
            <!-- =================================================================================================================================-->
            <span v-show="showPersonal">
              <v-row no-gutters>
                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('nation')"   :lstData="nationList" v-model="data.NATION" :rules="validationRule.selectRules"
                    prepend-inner-icon="mdi-pencil-circle-outline" @click:prepend-inner="commcodeDialog('HR0009', 'nationList')" 
                   > </BaseSelect>
                </v-col>
                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseInput :clearable="false" outlined  :label="$t('tel')" v-model="data.TEL" ></BaseInput>
                </v-col>
                <v-col cols='12' lg='6' class="px-1 py-1">
                  <BaseInput :clearable="false" outlined  :label="$t('email')" v-model="data.EMAIL" ></BaseInput>
                </v-col>
              </v-row>

              <v-row no-gutters>
                <v-col cols='12' lg='3'  class="px-1 py-1">
                  <BaseDatePicker :clearable="false" :outlined="true"      :label="$t('birth_dt')" :selectMode="false" v-model="data.BIRTH_DT"  null :rules="validationRule.nameRules"></BaseDatePicker>
                </v-col>

                <v-col cols='12' lg='3'  class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('place_birth')"   :lstData="birthPlaceList" v-model="data.PLACE_BIRTH"
                    prepend-inner-icon="mdi-pencil-circle-outline" @click:prepend-inner="commcodeDialog('HR0021', 'birthPlaceList')" 
                  > </BaseSelect>
                </v-col>

                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('gender')"   :lstData="genderList" v-model="data.SEX"> </BaseSelect>
                </v-col>

                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('marital_status')"   :lstData="marriedList" v-model="data.MARRIED_YN"> </BaseSelect>
                </v-col>
              </v-row>

              <v-row no-gutters>
                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseInput :clearable="false" outlined  :label="$t('person_id')" v-model="data.PERSON_ID" ></BaseInput>
                </v-col>

                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseDatePicker :clearable="false" :outlined="true"      :label="$t('issue_dt')" v-model="data.ISSUE_DT" null ></BaseDatePicker>
                </v-col>

                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('place_per_id')"   :lstData="placeIDList" v-model="data.PLACE_PER_ID" 
                    prepend-inner-icon="mdi-pencil-circle-outline" @click:prepend-inner="commcodeDialog('HR0014', 'placeIDList')" 
                  > </BaseSelect>
                </v-col>

                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('native_country')"   :lstData="nativeCountryList" v-model="data.NATIVE_COUNTRY" 
                    prepend-inner-icon="mdi-pencil-circle-outline" @click:prepend-inner="commcodeDialog('HR0021', 'nativeCountryList')" 
                  > </BaseSelect>
                </v-col>
              </v-row>

              <v-row no-gutters>
                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('edu_type')"   :lstData="eduList" v-model="data.EDU_TYPE" 
                    prepend-inner-icon="mdi-pencil-circle-outline" @click:prepend-inner="commcodeDialog('HR0011', 'eduList')" 
                  > </BaseSelect>
                </v-col>

                <v-col cols='12' lg='3' style="display:none" class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('ethnic_type')"   :lstData="ethnicList" v-model="data.ETHNIC_TYPE" 
                    prepend-inner-icon="mdi-pencil-circle-outline" @click:prepend-inner="commcodeDialog('HR0015', 'ethnicList')" 
                  > </BaseSelect>
                </v-col>

                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('relig_type')"   :lstData="religList" v-model="data.RELIG_TYPE" 
                    prepend-inner-icon="mdi-pencil-circle-outline" @click:prepend-inner="commcodeDialog('HR0016', 'religList')" 
                  > </BaseSelect>
                </v-col>
              </v-row>
            </span>
            <!-- =================================================================================================================================-->

            <!-- =================================================CONTRACT INFO================================================================== -->
            <!-- =================================================================================================================================-->
            <v-row class='my-0 py-0' :class="!showContract ? 'pb-2' : ''">
              <v-col cols='12' class='my-0 py-0' >
                <v-card-title class="subtitle-1 primary-gradient white--text py-1" @click="onDisplayTab('CONTRACT')" style="cursor: pointer;">
                  <span>{{ $t('contract') }}</span>
                </v-card-title>
              </v-col>
            </v-row>

            <span v-show="showContract">
              <v-row no-gutters>
                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('prob_type')"   
                              :lstData="probList" v-model="data.PROB_TYPE" :rules="validationRule.selectRules"
                              @change="getProbationDate"
                    > </BaseSelect>
                </v-col>

                <v-col cols='12' lg='3' class="px-0 py-0">
                  <v-row  no-gutters>
                    <v-col cols='12' lg='6' class="px-1 py-1">
                      <BaseDatePicker :clearable="false" :outlined="true"     :label="$t('begin_probation')" v-model="data.BEGIN_PROBATION" null readonly></BaseDatePicker>
                    </v-col>
                    <v-col cols='12' lg='6' class="px-1 py-1">
                      <BaseDatePicker :clearable="false" :outlined="true"     :label="$t('end_probation')" v-model="data.END_PROBATION" null :readonly="data.PROB_TYPE ==='03' ? false : true" :rules="validationRule.nameRules"> </BaseDatePicker>
                    </v-col>
                  </v-row>
                </v-col>

                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('contract_type')"   :lstData="contractList" v-model="data.CONTRACT_TYPE" disabled > </BaseSelect>
                </v-col>

                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseInput :clearable="false" outlined  :label="$t('contract_no')" v-model="data.CONTRACT_NO" readonly ></BaseInput>
                </v-col>
              </v-row>
            </span>
            <!-- =================================================================================================================================-->

            <!-- ====================================================FLAG INFO====================================================================-->
            <!-- =================================================================================================================================-->
            <v-row class='my-0 py-0' :class="!showFlag ? 'pb-2' : ''">
              <v-col cols='12' class='my-0 py-0' >
                <v-card-title class="subtitle-1 primary-gradient white--text py-1"   @click="onDisplayTab('FLAG')" style="cursor: pointer;">
                  <span>{{ $t('flag') }}</span>
                </v-card-title>
              </v-col>
            </v-row>

            <span v-show="showFlag">
              <v-row no-gutters align="center">
                <v-col class="px-1 py-1"> <BaseCheckbox  v-model="data.SALARY_YN"  :label="$t('salary_yn')" color="red darken-3" true-value="Y" false-value="N"></BaseCheckbox> </v-col>
                <v-col class="px-1 py-1"> <BaseCheckbox  v-model="data.NET_SALARY_YN"  :label="$t('net_yn')" color="red darken-3" true-value="Y" false-value="N"></BaseCheckbox> </v-col>
                <v-col class="px-1 py-1"> <BaseCheckbox  v-model="data.OT_YN"  :label="$t('ot_yn')" color="red darken-3" true-value="Y" false-value="N"></BaseCheckbox> </v-col>
                <v-col class="px-1 py-1"> <BaseCheckbox  v-model="data.UNION_YN"  :label="$t('union_yn')" color="red darken-3" true-value="Y" false-value="N"></BaseCheckbox> </v-col>
                <v-col class="px-1 py-1"> <BaseCheckbox  v-model="data.SOCIAL_YN"  :label="$t('social_yn')" color="red darken-3" true-value="Y" false-value="N"></BaseCheckbox> </v-col>
                <v-col class="px-1 py-1"> <BaseCheckbox  v-model="data.HEALTH_YN"  :label="$t('health_yn')" color="red darken-3" true-value="Y" false-value="N"></BaseCheckbox> </v-col>
                <v-col class="px-1 py-1"> <BaseCheckbox  v-model="data.UNEMP_YN"  :label="$t('unemp_yn')" color="red darken-3" true-value="Y" false-value="N"></BaseCheckbox> </v-col>
                <v-col class="px-1 py-1"> <BaseCheckbox  v-model="data.ACCIDENT_INS_YN"  :label="$t('accident_ins_yn')" color="red darken-3" true-value="Y" false-value="N"></BaseCheckbox> </v-col>
              </v-row>
            </span>
            <!-- =================================================================================================================================-->

            <!-- =================================================SALARY INFO================================================================== -->
            <!-- =================================================================================================================================-->
            <v-row class='my-0 py-0'  :class="!showSalary ? 'pb-2' : ''">
              <v-col cols='12' class='my-0 py-0' >
                <v-card-title class="subtitle-1 primary-gradient white--text py-1"  @click="onDisplayTab('SALARY')" style="cursor: pointer;">
                  <span>{{ $t('salary') }}</span>
                </v-card-title>
              </v-col>
            </v-row>
            
            <span v-show="showSalary">
              <v-row no-gutters>
                <v-col cols='12' lg='6' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('sal_period')"   :lstData="salPeriodList" v-model="data.SAL_PERIOD" > </BaseSelect>
                </v-col>

                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseInput :clearable="false" outlined  :label="$t('ale_day_in_year')" v-model="data.ALE_DAY_IN_YEAR" ></BaseInput>
                </v-col>

                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseInput :clearable="false" outlined  :label="$t('pit_tax_no')" v-model="data.PIT_TAX_NO" ></BaseInput>
                </v-col>
              </v-row>

              <v-row no-gutters>
                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('salary_type')"   :lstData="salTypeList" v-model="data.SALARY_TYPE" > </BaseSelect>
                </v-col>
                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('pay_type')"   :lstData="payTypeList" v-model="data.PAY_TYPE" > </BaseSelect>
                </v-col>
                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('money_kind')"   :lstData="moneyKindList" v-model="data.MONEY_KIND" > </BaseSelect>
                </v-col>
              </v-row>

              <v-row no-gutters>
                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('bank_type')"   :lstData="bankTypeList" v-model="data.BANK_TYPE" 
                    prepend-inner-icon="mdi-pencil-circle-outline" @click:prepend-inner="commcodeDialog('HR0020', 'bankTypeList')" 
                  > </BaseSelect>
                </v-col>
                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('bank_branch')"   :lstData="bankBranchList" v-model="data.BANK_BRANCH"
                    prepend-inner-icon="mdi-pencil-circle-outline" @click:prepend-inner="commcodeDialog('HR0116', 'bankBranchList')" 
                   > </BaseSelect>
                </v-col>
                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseInput :clearable="false" outlined  :label="$t('account')" v-model="data.ACCOUNT" ></BaseInput>
                </v-col>
              </v-row>

              <v-row no-gutters>
                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('cost_group')"   :lstData="costgroupList" v-model="data.COST_GROUP" > </BaseSelect>
                </v-col>
                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('cost_kind')"   :lstData="costkindList" v-model="data.COST_KIND" > </BaseSelect>
                </v-col>
                <v-col cols='12' lg='3' class="px-1 py-1">
                  <BaseInput :clearable="false" outlined  :label="$t('cost_center')" v-model="data.PL_NM" readonly @click='openCostCenter'></BaseInput>
                </v-col>
              </v-row>

              <v-row no-gutters v-if="salary_security === 'Y'">
                <v-col cols='12' lg='3' class="px-1 py-1">
                  <number-control :outlined="true"  :inputValue="data.LEVEL1_SAL" @returnValue="data.LEVEL1_SAL = $event" :label="$t('level1_sal')" ></number-control>
                </v-col>
                <v-col cols='12' lg='3' class="px-1 py-1">
                  <number-control :outlined="true"  :inputValue="data.BASIC_SAL" @returnValue="data.BASIC_SAL = $event" :label="$t('basic_sal')"></number-control>
                </v-col>
                <v-col cols='12' lg='3' class="px-1 py-1" v-for="(item, idx) in  allowModel" :key="idx">
                  <number-control 
                    :model="item" :outlined="true" 
                    :inputValue="item.value" 
                    @returnValue="onSetAllow" 
                    :label="item.label"
                  ></number-control>
                </v-col>
              </v-row>
            </span>
          </BaseTab>

          <BaseTab :name="$t('expand2')">
              <v-row no-gutters class="py-1">
                <v-col lg="12">
                  <v-card-title class="subtitle-1 primary-gradient white--text py-1"  @click="onDisplayTab('EXP')" style="cursor: pointer;">
                    <span >{{ $t('experience')}}</span>
                  </v-card-title>
                </v-col>
              </v-row>
              <v-row no-gutters v-show="showExp">
                <v-spacer></v-spacer>
                <BaseButton btn_type="default" icon_type="add" :btn_text="$t('add')" @onclick="onAddNewEXP"  v-bind:disabled.sync="isProcessing" />
                <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')" @onclick="onSaveEXP"  v-bind:disabled.sync="isProcessing" />
                <BaseButton btn_type="default" icon_type="delete" :btn_text="$t('delete')" @onclick="onDeleteEXP(true)"  v-bind:disabled.sync="isProcessing" />
                <BaseButton btn_type="default" icon_type="undelete" :btn_text="$t('undelete')" @onclick="onDeleteEXP(false)"  v-bind:disabled.sync="isProcessing"  />
              </v-row>
              <v-row no-gutters v-show="showExp" >
                <v-col cols="12">
                  <BaseGridView :headertype="1" ref='idGridEXP' 
                    :height="250" :header="headerEXP" :editable="true" :multiselect="true"   
                  ></BaseGridView>
                </v-col>
              </v-row>

              <v-row no-gutters class="py-1">
                <v-col lg="12">
                  <v-card-title class="subtitle-1 primary-gradient white--text py-1"  @click="onDisplayTab('EDU')" style="cursor: pointer;">
                    <span >{{ $t('education')}}</span>
                  </v-card-title>
                </v-col>
              </v-row>

              <v-row no-gutters v-show="showEdu">
                <v-spacer></v-spacer>
                <BaseButton btn_type="default" icon_type="add" :btn_text="$t('add')" @onclick="onAddNewEDU"  v-bind:disabled.sync="isProcessing" />
                <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')" @onclick="onSaveEDU"  v-bind:disabled.sync="isProcessing" />
                <BaseButton btn_type="default" icon_type="delete" :btn_text="$t('delete')" @onclick="onDeleteEDU(true)"  v-bind:disabled.sync="isProcessing" />
                <BaseButton btn_type="default" icon_type="undelete" :btn_text="$t('undelete')" @onclick="onDeleteEDU(false)"  v-bind:disabled.sync="isProcessing"  />
              </v-row>

              <v-row no-gutters v-show="showEdu" >
                <v-col cols="12">
                  <BaseGridView :headertype="1" ref='idGridEDU'  
                    :height="250" :header="headerEDU" :editable="true" :multiselect="true"   
                  ></BaseGridView>
                </v-col>
              </v-row>

              <v-row no-gutters class="py-1">
                <v-col lg="12">
                  <v-card-title class="subtitle-1 primary-gradient white--text py-1"  @click="onDisplayTab('OTHER')" style="cursor: pointer;">
                    <span >{{ $t('other_infomation')}}</span>
                  </v-card-title>
                </v-col>
              </v-row>

              <v-row no-gutters v-show="showOther">
                <v-spacer></v-spacer>
                <BaseButton btn_type="default" icon_type="add" :btn_text="$t('add')" @onclick="onAddNewOTHER"  v-bind:disabled.sync="isProcessing" />
                <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')" @onclick="onSaveOTHER"  v-bind:disabled.sync="isProcessing" />
                <BaseButton btn_type="default" icon_type="delete" :btn_text="$t('delete')" @onclick="onDeleteOTHER(true)"  v-bind:disabled.sync="isProcessing" />
                <BaseButton btn_type="default" icon_type="undelete" :btn_text="$t('undelete')" @onclick="onDeleteOTHER(false)"  v-bind:disabled.sync="isProcessing"  />
              </v-row>

              <v-row no-gutters v-show="showOther" >
                <v-col cols="12">
                  <BaseGridView :headertype="1" ref='idGridOTHER'  
                    :height="250" :header="headerOTHER" :editable="true" :multiselect="true"
                  ></BaseGridView>
                </v-col>
              </v-row>
          </BaseTab>
        </BaseTabs>
      </v-col>
    </v-row>
   </v-form>
   <cost-center-dialog  ref='costcenterdialog' :companyPK="selectedCompany" @returnData='onSelectCostCenter'></cost-center-dialog>
   <CommCodeModify ref="commcodemodify" :tco_company_pk="selectedCompany" :parent_code="parentCodeModify" @callback="commcodeCallback"></CommCodeModify>
   <OrganizationDialog ref="orgDialog" :height="400" @callback="callbackOrg" :biz_place="selectedBizPlace"></OrganizationDialog>
   <OrganizationDialog ref="orgDialogForm" :height="400" @callback="callbackOrgForm" :biz_place="data.TCO_BUSPLACE_PK"></OrganizationDialog>
   <GwLoading :visible="showLoading" />
  </v-container>  
</template> 

<script>
  import NumberControl from '@/components/control/NumberControl.vue';
  import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
  import CostCenter from '@/components/dialog/CostCenterDialog';
  import CommCodeModify from '@/components/dialog/CommonCodeModifyDialog';
  import OrganizationDialog from '@/components/dialog/OrganizationDialog.vue';
  import moment from 'moment'

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'number-control': NumberControl,
      'hr-grid' :HRBasicGrid ,
      'cost-center-dialog' : CostCenter,
      CommCodeModify,
      OrganizationDialog
    },

    data: () => ({
      costcenterprop:[ ],
      actionProcess:'',
      formIsValid: undefined,
      selectedCompany:0,
      selectedORG:null,
      parentCodeModify:null,
      objListModify: null,
      searchText:'',
      header1:[],
      searchData:[],
      headerEXP:[],
      headerEDU:[],
      headerOTHER:[],
      salaryStandardFix:[],
      selectedBizPlace:null,
      bizPlaceList:[],
      orgListDisplay:[],
      orgListFormDisplay:[],

      //flag show hide tab
      //=======================
      //expand 1
      showPersonal: true,
      showContract:false,
      showFlag:false,
      showSalary: false,

      //expand 2
      showExp:true,
      showEdu:false,
      showOther:false,
      //=======================
      search_yn:false,
      selectedTab:'1',
      orgList:[],
      wgList:[],
      empTypeList:[],
      posList:[],
      jobList:[],
      birthPlaceList:[],
      genderList:[],
      marriedList:[],
      placeIDList:[],
      nationList:[],
      eduList:[],
      ethnicList:[],
      religList:[],
      nativeCountryList:[],
      probList:[],
      contractList:[],
      salPeriodList:[],
      salTypeList:[],
      payTypeList:[],
      moneyKindList:[],
      bankTypeList:[],
      bankBranchList:[],
      costgroupList:[],
      costkindList:[],
      resignList:[],

      salary_security:'N',
      allowanceList:[],
      allowModel:[],

      pk:0,
      data:null,
      showLoading:false,
      params: [ 
        "_rowstatus", "PK", "EMP_ID", "ID_NUM", "JOIN_DT", "LEFT_DT", "FULL_NAME", "JOB_TYPE", "POS_TYPE", "TCO_ORG_PK", "THR_WG_PK", "EMPLOYEE_TYPE", 
        "PERMANENT_ADDR", "PRESENT_ADDR", "NATION", "TEL", "EMAIL", "BIRTH_DT", "PLACE_BIRTH", "SEX", "MARRIED_YN", "PERSON_ID", 
        "ISSUE_DT", "PLACE_PER_ID", "NATIVE_COUNTRY", "EDU_TYPE", "ETHNIC_TYPE", "RELIG_TYPE", "PROB_TYPE", "BEGIN_PROBATION", "END_PROBATION", 
        "CONTRACT_TYPE", "CONTRACT_NO", "SALARY_YN", "NET_SALARY_YN", "OT_YN", "UNION_YN", "SOCIAL_YN", "HEALTH_YN", "UNEMP_YN", "SAL_PERIOD", 
        "ALE_DAY_IN_YEAR", "PIT_TAX_NO", "SALARY_TYPE", "PAY_TYPE", "MONEY_KIND", "BANK_TYPE", "BANK_BRANCH", "ACCOUNT", 
        "COST_GROUP", "COST_KIND", "TAC_ABPL_PK", "PHOTO_PK", "ID_BY_HAND", "LEVEL1_SAL", "BASIC_SAL",
        "ALLOW_AMT1", "ALLOW_AMT2", "ALLOW_AMT3", "ALLOW_AMT4", "ALLOW_AMT5", "ALLOW_AMT6", "ALLOW_AMT7", "ALLOW_AMT8", "ALLOW_AMT9", "ALLOW_AMT10", 
        "ALLOW_AMT11", "ALLOW_AMT12", "ALLOW_AMT13", "ALLOW_AMT14", "ALLOW_AMT15", "ALLOW_AMT16", "ALLOW_AMT17", "ALLOW_AMT18", "ALLOW_AMT19", "ALLOW_AMT20", "ACCIDENT_INS_YN",
        "RESIGN_TYPE","TCO_BUSPLACE_PK"
      ] ,
      loadedBizplaceData: false,

      dsoSearch:{
        type: 'grid',
        selpro: 'hr_sel_1010015_search_grid_biz',
      },

      dsoEmpPk: {
        type: 'control',
        selpro: 'hr_sel_1010015_emp_pk',
      },

      dsoMain: {
        type: 'control',
        selpro: 'hr_sel_1010015_main_emp_biz',
        updpro: 'hr_upd_1010015_main_emp_biz',
      },

      dsoProbDt: {
        type: 'process',
        updpro: 'hr_sel_1010015_prob_dt',
      },

      dsoEXP: {
        type: 'grid',
        selpro: 'hr_sel_1010015_EXP',
        updpro: 'hr_upd_1010015_exp',
        elname:[
          "_rowstatus", "PK", "THR_EMP_PK", "COM_NM", "START_DT", "END_DT", "POSITION", "DUTIES", "REASON_LEFT", "REMARK"
        ],
        requirecol:[ "COM_NM"]
      },

      dsoEDU: {
        type: 'grid',
        selpro: 'hr_sel_1010015_edu',
        updpro: 'hr_upd_1010015_edu',
        elname:[
          "_rowstatus", "PK", "THR_EMP_PK", "E_NAME", "START_DT", "END_DT", "MAJOR", "RESULT", "REMARK"
        ],
        requirecol:[ "E_NAME"]
      },

      dsoOTHER: {
        type: 'grid',
        selpro: 'hr_sel_1010015_OTHER',
        updpro: 'hr_upd_1010015_OTHER',
        elname:[
          "_rowstatus", "PK", "THR_EMP_PK", "NOTE_1", "NOTE_2", "NOTE_3", "NOTE_4", "NOTE_5"
        ],
        requirecol:[ "NOTE_1"]
      }
    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
     
    },
    watch:{
      'data.JOIN_DT': function(value){
        if(value && this.data.PROB_TYPE){
          this.getProbationDate();
        }
      },
      'data.LEFT_DT': function(value){
        if(!value ){
          this.data.RESIGN_TYPE = "";
        }
      },
      'data.TCO_BUSPLACE_PK': function(value){
        if(value) {
          this.loadedBizplaceData = false;
          this.filterOrgByBizForm(value);
          setTimeout(() => {
            this.getDynamicData();
          }, 500);
        }
      },

      selectedORG: function(value){
        if(value){
          this.onSearch();
        }
      },
      selectedBizPlace:{
          immediate:true,
          handler: function (value) {
            this.filterOrgByBiz(value);
            this.onSearch();
          }
      }
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.initOject();
      this.prepareCommonData();
      
    },

    methods: {
      filterOrgByBiz( selectedBiz ){
        if(selectedBiz && Array.isArray(selectedBiz)) {
          this.orgListDisplay = this.orgList.filter( q => {
            if(q["ORG_TYPE"] == '01' ) return true; //head center ko co biz
            else {
                return selectedBiz.some( a => a == q["TCO_BUSPLACE_PK"]);
            }
          });
        }
      },

      filterOrgByBizForm( selectedBiz ){
        let tmp = [selectedBiz];
        if(tmp && Array.isArray(tmp)) {
          this.orgListFormDisplay = this.orgList.filter( q => {
            if(q["ORG_TYPE"] == '01' ) return true; //head center ko co biz
            else {
                return tmp.some( a => a == q["TCO_BUSPLACE_PK"]);
            }
          });
        }
      },

      openOrgList(){
        this.$refs.orgDialog.dialogIsShow = true;
      },

      callbackOrg(data) {
        if(data) {
          this.selectedORG = data.PK;
        }
      },

      openOrgListForm(){
        this.$refs.orgDialogForm.dialogIsShow = true;
      },

      callbackOrgForm(data) {
        if(data) {
          this.data.TCO_ORG_PK = data.PK;
        }
      },
      
      initOject(){
        this.data = this._initObject(this.params);
        this.data.PK = null;
        this.data.ID_BY_HAND= 'N';
        this.data.SALARY_YN= 'Y';
        this.data.OT_YN= 'Y';
        this.data.MONEY_KIND = "01";
        this.data.ALE_DAY_IN_YEAR = 12;
        this.data.RESIGN_TYPE = "";
      },

      onReset(){
        this.initOject();
        try{this.data.SAL_PERIOD = this.salPeriodList ? this.salPeriodList[0].CODE : "";} catch(e) {}
        this.onBindAllow();
        this.$refs.idGridEXP.onClear();
        this.$refs.idGridEDU.onClear();
        this.$refs.idGridOTHER.onClear();
      },

      async prepareCommonData(){
        this.orgList = await this._getOrgByUser(this.user.PK);
        this.bizPlaceList = await this._getBizPlaceBuUser(this.user.PK);
        this.selectedBizPlace = this.bizPlaceList.map( q => { return q["PK"]});

        this.header1 = [
            { title: ("emp_id"),  field: "EMP_ID",  type: ""},
            { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250},
            ];

        this.headerEXP = [
           { title: ("com_nm"),  field: "COM_NM",  editable: true, type: "", width: 200},
           { title: ("start_dt"),  field: "START_DT",  editable: true, type: "date"},
           { title: ("end_dt"),  field: "END_DT",  editable: true, type: "date"},
           { title: ("position"),  field: "POSITION",  editable: true, type: "", width: 200},
           { title: ("duties"),  field: "DUTIES",  editable: true, type: "", width: 200},
           { title: ("reason_left"),  field: "REASON_LEFT",  editable: true, type: "", width: 200},
           { title: ("remark"),  field: "REMARK",  editable: true, type: "", width: 200},
        ];

        this.headerEDU = [
           { title: ("e_name"),  field: "E_NAME",  editable: true, type: "", width: 200},
           { title: ("start_dt"),  field: "START_DT",  editable: true, type: "date"},
           { title: ("end_dt"),  field: "END_DT",  editable: true, type: "date"},
           { title: ("major"),  field: "MAJOR",  editable: true, type: "", width: 200},
           { title: ("result"),  field: "RESULT",  editable: true, type: "", width: 200},
           { title: ("remark"),  field: "REMARK",  editable: true, type: "", width: 200},
        ];

        this.headerOTHER = [
          { title: ("note_1"),  field: "NOTE_1",  editable: true, type: "", width: 200},
          { title: ("note_2"),  field: "NOTE_2",  editable: true, type: "", width: 200},
          { title: ("note_3"),  field: "NOTE_3",  editable: true, type: "", width: 200},
          { title: ("note_4"),  field: "NOTE_4",  editable: true, type: "", width: 200},
          { title: ("note_5"),  field: "NOTE_5",  editable: true, type: "", width: 200},
        ];
      },

      async getDynamicData(){
        this.wgList =  await this._getWorkGroupByBiz(this.selectedCompany, this.data.TCO_BUSPLACE_PK);
        let parentCodes = [
            "HR0017", "HR0008", "HR0010", "HR0021", "HR0007", "HR0252", "HR0014"
          , "HR0009", "HR0011", "HR0015", "HR0016", "HR0021", "HR0002", "HR0001"
          , "HR0030", "HR0056", "HR0023", "HR0040", "HR0020", "HR0116", "HR0092"

        ] ;
        let parentCodes2 = [  "HR0093", "HR0019", "HR0006", "HR0004"  ] ;
        let listCommonCode = await this._getHRCode2(parentCodes, this.selectedCompany, false, this.data.TCO_BUSPLACE_PK);
        let listCommonCode2 = await this._getHRCode2(parentCodes2, this.selectedCompany, false, this.data.TCO_BUSPLACE_PK);

        let maritals = [
          { CODE: "N", NAME: this.$t("single")},
          { CODE: "Y", NAME: this.$t("married")},
          { CODE: "D", NAME: this.$t("divorced")},
        ];
        
        this.empTypeList = listCommonCode[0];
        this.posList = listCommonCode[1];
        this.jobList = listCommonCode[2];
        this.birthPlaceList = listCommonCode[3];
        this.genderList = listCommonCode[4];
        this.marriedList = maritals;
        this.placeIDList = listCommonCode[6];
        this.nationList = listCommonCode[7];
        this.eduList = listCommonCode[8];
        this.ethnicList = listCommonCode[9];
        this.religList = listCommonCode[10];
        this.nativeCountryList = listCommonCode[11];
        this.probList = listCommonCode[12];
        this.contractList = listCommonCode[13];
        this.salPeriodList = listCommonCode[14];
        this.salTypeList = listCommonCode[15];
        this.payTypeList = listCommonCode[16];
        this.moneyKindList = listCommonCode[17];
        this.bankTypeList = listCommonCode[18];
        this.bankBranchList = listCommonCode[19];
        this.costgroupList = listCommonCode[20];

        this.costkindList = listCommonCode2[0];
        this.allowanceList = listCommonCode2[1];
        this.salaryStandardFix = listCommonCode2[2];
        this.resignList = listCommonCode2[3];

        this.resignList.push({CODE: "", NAME: " "});

        this.salPeriodList = this.salPeriodList.filter( x => x.NUM1 === "1"); // chi lay active
        try{this.data.SAL_PERIOD = this.salPeriodList ? this.salPeriodList[0].CODE : "";} catch(e) {}
        this.allowanceList =  this.allowanceList.filter( x => x.NUM1 === "1");
        this.allowanceList.forEach((x,idx) =>{
          //this.allowModel[idx] = {  colName : x.VAL10.toUpperCase(), value : 0, label: x.NAME  };
          this.allowModel[idx] = {  colName : "ALLOW_AMT"+ (x.CODE.replace("A","")), value : 0, label: x.NAME  };
        })

        this.salary_security = await this._getSalarySecurity(this.user.PK);
        try {
          const aleIDX = this.salaryStandardFix.findIndex(x => x.CODE === "05");
          if(aleIDX >=0) {
            this.data.ALE_DAY_IN_YEAR =  this.salaryStandardFix[aleIDX].NUM1 ?  this.salaryStandardFix[aleIDX].NUM1 : 12;
          }
        }
        catch (e) {  }

        this.loadedBizplaceData = true;
      },
      
      async onSearch(){
        this.dsoSearch.para = [this.selectedORG, this.searchText, this.selectedBizPlace ? this.selectedBizPlace.join(',') : ''];
        try{
          this.$refs.idGrid.onSearch(this.dsoSearch);
        } catch {}
      },

      async selectedEmp(data){
        if(data.data){
          this.data.PK = data.data.PK;
          await this.getEmployee();
        }
      },

      openSearch(){
        this.search_yn = !this.search_yn;
      },


      openCostCenter(){
        this.costcenterprop = {companyPK: this.selectedCompany, plcPK:''};
        this.$refs.costcenterdialog.dialogIsShow = true;
      },

      onSelectCostCenter(data){

        this.data.TAC_ABPL_PK = data.PK;
        this.data.PL_NM = data.CODE;

      },

      commcodeDialog(parent, objList){
        this.parentCodeModify =  parent;
        this.objListModify = objList;
        this.$refs.commcodemodify.dialogIsShow = true;
      },

      async commcodeCallback(data, flagModify){
        if(flagModify) {
          this[this.objListModify] =  await this._getHRCode(this.parentCodeModify, this.selectedCompany, this.data.TCO_BUSPLACE_PK);
        }
      },


      //display tab
      onDisplayTab(obj){
        switch(obj){
          case "PERSONAL":  {  this.showPersonal  = !this.showPersonal; break; }
          case "CONTRACT":  {  this.showContract  = !this.showContract; break; }
          case "FLAG": { this.showFlag  = !this.showFlag; break; }
          case "SALARY": { this.showSalary  = !this.showSalary; break; }
          case "EXP":  {  this.showExp  = !this.showExp; break; }
          case "EDU": {  this.showEdu  = !this.showEdu; break; }
          case "OTHER":  { this.showOther  = !this.showOther;  break; }
        }
      },

      //================================EMPLOYEE CONTROL=================================================
      //=================================================================================================
      async getEmployeePk(){
        this.dsoEmpPk.para = [this.data.EMP_ID]

        const result = await this._dsoCall(this.dsoEmpPk, 'select', false)
        if(result) {
          this.data.PK = result.PK;
          if(this.data.PK>0){
            await this.getEmployee();
          } else {
            this.showNotification("danger", this.$t("dont_have_emp_id"), '');
          }
        } else {
          this.showNotification("danger", this.$t("dont_have_emp_id"), '');
        }
      },

      async getEmployee(){
        this.dsoMain.para = [this.data.PK];

        const result = await this._dsoCall(this.dsoMain, 'select', false)
        if(result) {
          //this.data = result;
          this.showLoading = true;
          if(this.data.TCO_BUSPLACE_PK != result.TCO_BUSPLACE_PK) {
            this.data.TCO_BUSPLACE_PK = result.TCO_BUSPLACE_PK;
            this.loadedBizplaceData = false;

            while(!this.loadedBizplaceData) {
              await this.wait(100);
            }
          }
          
          this.data = {...result};

          this.onBindAllow();

          await this.onSearchEXP();
          await this.onSearchEDU();
          await this.onSearchOTHER();

          this.showLoading = false;
        } 
      },

      async getProbationDate(){
        if(this.data.PK == null || this.data.PK == undefined) {
          if(!this.data.JOIN_DT){
            this.showNotification("danger", this.$t("select_join_dt"), '');
            return;
          }
          this.dsoProbDt.para =  [this.data.PROB_TYPE, this.data.JOIN_DT]

          const result = await this._dsoCall( this.dsoProbDt, 'process', false)
          if(result) {
            const rtn = result[0];
            this.data.BEGIN_PROBATION = rtn.BEGIN_PROBATION;
            this.data.END_PROBATION = rtn.END_PROBATION;
          } 
        }
      },

      onBindAllow(){
        for(let i = 0; i< this.allowModel.length; i++){
          if(this.params.includes(this.allowModel[i].colName) )
          {
            this.allowModel[i].value = this.data[this.allowModel[i].colName];
          }
        }
      },

      onSetAllow(value, model){
        this.data[model.colName] = value;
      },

      async onDelete(){
        this.data._rowstatus ='d';
        await this.onSave();
      },

      async onSave(){
        if(   
              this.$refs.entryForm.validate() 
              && this.$refs.idGridEXP.onCheckValid(["COM_NM"])  
              && this.$refs.idGridEDU.onCheckValid(["E_NAME"])
              && this.$refs.idGridOTHER.onCheckValid(["NOTE_1"]) 
          ) 
        {
          let savedPhoto = await this.$refs.photo.Save();
          this.formIsValid = true;

          if(this.data._rowstatus !=='i' && this.data._rowstatus !=='d'){
            this.data._rowstatus = 'u';
          }
          let _status = this.data._rowstatus+"";

          this.dsoMain.para = [this.data.PK];
          this.dsoMain.elname = this.params;
          this.dsoMain.data = this.data;

          const result = await this._dsoCall(this.dsoMain, 'update', true)
          if(result) {
            this.data = result;

            if(_status !== 'd') {
              this.onSaveEXP();
              this.onSaveEDU();
              this.onSaveOTHER();
            }
            
            if(this.search_yn){
              this.onSearch();
            }
          } else {
            this.showNotification("danger", this.$t("error_occurs"), '');
          }
        }else{
          this.formIsValid = false;
          this.showNotification("danger", this.$t("please_input_data"), '');
        }
      },

      async onSearchEXP(){
        this.dsoEXP.para = [this.data.PK];
        this.$refs.idGridEXP.onSearch(this.dsoEXP);
      },

      async onAddNewEXP(){
        let newData = { PK: new Date(), _rowstatus: 'i' };
        this.$refs.idGridEXP.onAdd(newData);
      },

      async onSaveEXP(){
        this.$refs.idGridEXP.onSetAll("THR_EMP_PK", this.data.PK, false);
        this.dsoEXP.para = [this.data.PK];

        this.$refs.idGridEXP.onSave(this.dsoEXP, false);
      },

      async onDeleteEXP(isDelete){
        this.$refs.idGridEXP.onSetMarkedDelete(isDelete);
      },

      async onSearchEDU(){
        this.dsoEDU.para =  [this.data.PK];
        this.$refs.idGridEDU.onSearch(this.dsoEDU);
      },

      async onAddNewEDU(){
        let newData = { PK: new Date(), _rowstatus: 'i' };
        this.$refs.idGridEDU.onAdd(newData);
      },

      async onSaveEDU(){
        this.$refs.idGridEDU.onSetAll("THR_EMP_PK", this.data.PK, false);
        this.dsoEDU.para =  [this.data.PK];

        this.$refs.idGridEDU.onSave(this.dsoEDU, false);
      },

      async onDeleteEDU(isDelete){
        this.$refs.idGridEDU.onSetMarkedDelete(isDelete);
      },

      async onSearchOTHER(){
        this.dsoOTHER.para =  [this.data.PK];
        this.$refs.idGridOTHER.onSearch(this.dsoOTHER);
      },

      async onAddNewOTHER(){
        let newData = { PK: new Date(), _rowstatus: 'i' };
        this.$refs.idGridOTHER.onAdd(newData);
      },

      async onSaveOTHER(){
        this.$refs.idGridOTHER.onSetAll("THR_EMP_PK", this.data.PK, false);
        this.dsoOTHER.para =  [this.data.PK];

        this.$refs.idGridOTHER.onSave(this.dsoOTHER, false);
      },

      async onDeleteOTHER(isDelete){
        this.$refs.idGridOTHER.onSetMarkedDelete(isDelete);
      },
      //=================================================================================================
      //=================================================================================================

    } 
  }
</script>
