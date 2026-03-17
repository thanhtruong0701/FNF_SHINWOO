<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize" >
        
         <BaseTabs>
        <!---------------TAB:   CURRENT SAL ------------------->
        <!---------------TAB:   CURRENT SAL ------------------->
        <!---------------TAB:   CURRENT SAL ------------------->
        <!---------------TAB:   CURRENT SAL ------------------->

            <BaseTab :name="$t('CURRENT SAL')" :eager="false">
                <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList1" v-model="selectedOrg1"  
                                        v-on:change="searchWorkGroupByOrg1" prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                        @click:prepend-inner="openOrgList1"> </BaseSelect>                      
                            </v-col>

                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Work group')"   :lstData="wgList1" v-model="selectedGroup1" ></BaseSelect>                
                            </v-col>
                        </v-row>  
                    </v-col>


                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('position')" :lstData="positionList1" v-model="selectedPosition1" > </BaseSelect>          
                            </v-col>

                             <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList1" v-model="selectedStatus1"> </BaseSelect>          
                            </v-col>
                        </v-row>  
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                                <v-col cols="12" md="6"  class="px-1 py-0">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('employee_type')" :lstData="employeeTypeList1" v-model="selectedEmployeeType1" > </BaseSelect>
                                </v-col>

                                <v-col cols="12" md="6"  class="px-1 py-0">
                                    <BaseInput :outlined="true" :clearable="false"  :label="$t('search_name_id')" v-model="searchText1"  ></BaseInput> 
                                </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                        <v-col cols="12" md="10"  class="px-1 py-0">
                        <v-row>
                            <v-spacer></v-spacer>
                            <table width="80%" height= "100%" cellspacing="0" cellspading="0">
                                            <tr>
                                                <td>
                                                    <BaseButton btn_type="icon" large icon_type="search" :btn_text="$t('search')" @onclick="onSearch1" v-bind:disabled.sync="isProcessing"/>
                                                </td>
                                                <td>
                                                    <BaseButton btn_type="icon" large icon_type="save" :btn_text="$t('save')"  @onclick="onProcessConfirm('SAVE_DATA',onSave1)" v-bind:disabled.sync="isProcessing" />
                                                </td>

                                            </tr>
                            </table>
                        </v-row>
                        </v-col>
                    </v-row>  
                    </v-col>
                </v-row>

              <!------------>
                
                <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedJoinFrom1" outlined  :label="$t('join_from')"  ></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedJoinTo1" outlined  :label="$t('join_to')"  ></BaseDatePicker>
                            </v-col>
                        </v-row>  
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedLeftFrom1" outlined  :label="$t('left_from')"  ></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedLeftTo1" outlined  :label="$t('left_to')" ></BaseDatePicker>
                            </v-col>
                        </v-row>   
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="12"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedConfirmDt1" outlined  :label="$t('confirm_dt')"  ></BaseDatePicker>
                            </v-col>
                        </v-row>   
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                        <v-spacer></v-spacer>
                        <v-col cols="12" md="10"  class="px-1 py-0">
                            <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="reportList1" v-model="selectedReport1"  > </BaseSelect>
                        </v-col>
                        <v-col cols="12" md="2"  class="px-1 py-0">                        
                            <BaseButton btn_type="icon" medium icon_type="excel" setList:btn_text="$t('print')" @onclick="onReport1"  />
                        </v-col>
                        </v-row>  
                    </v-col>

                </v-row>
            <!------------>
                <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6" class="px-1 py-0" > 
                                <BaseInput number :outlined="true" :clearable="false"  :label="$t('prod_level2_sal_from')" v-model="selectedProdSalFrom1"  ></BaseInput> 
                            </v-col>
                            <v-col cols="12" md="6" class="px-1 py-0" > 
                                <BaseInput number :outlined="true" :clearable="false"  :label="$t('prod_level2_sal_to')" v-model="selectedProdSalTo1"  ></BaseInput> 
                            </v-col>
                        </v-row>  
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="3" class="px-1 py-0" > 
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('cal')" :lstData="calculationList1" v-model="selectedCalculation1"> </BaseSelect>          
                            </v-col>
                            <v-col cols="12" md="7" class="px-1 py-0" > 
                                <BaseInput number :outlined="true" :clearable="false"  :label="$t('prod_level2_sal')" v-model="selectedSetProdSal1"  ></BaseInput> 
                            </v-col>
                            <v-col cols="12" md="2" class="px-1 py-0" > 
                                <v-row no-gutters>
                                    <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet1" v-bind:disabled.sync="isProcessing"/>
                                </v-row>
                            </v-col>
                        </v-row>  
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="11"  class="px-1 py-0">
                                <hr-import :label="$t('import_pro_basic_salary')" 
                                    :tempfile="'report/10/31/standard/tmp_1031150_prod_tab_current.xlsx'"
                                    :proc="'HR_UPD_1031150_CURRENT_IMPORT'"
                                    :start_row="3"
                                    :add_param="imp_add_param1"
                                    :validate="imp_validate1">
                                </hr-import>
                            </v-col>
                        </v-row>   
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters> 
                            <v-col cols="12" md="9"  class="px-1 py-0">
                                <hr-import :label="$t('import_payment')" 
                                    :tempfile="'report/10/31/standard/tmp_1031150_payment_tab_current.xlsx'"
                                    :proc="'HR_UPD_1031150_IMP_PAYMENT'"
                                    :start_row="3"
                                    :add_param="imp_add_param2"
                                    :validate="imp_validate2">
                                </hr-import>
                            </v-col>

                            <v-col cols="12" md="3"  class="px-1 py-0">
                                <BaseDatePicker  month v-model="selectedApplyMonth1" outlined  :label="$t('apply_mon')"  class="px-0" :readonly="isInProcessing" :clearable="false"></BaseDatePicker>
                            </v-col>
                        </v-row>   
                    </v-col>   

                    <v-col cols="12" lg="3" class="px-0 py-0"></v-col>

                </v-row>
            <!------------>
              <BaseGridView :headertype="1" ref='idGrid1' :height="limitHeight" :header="header1" :editable="true" ></BaseGridView>

            </BaseTab>



        <!---------------TAB:   MONTH SAL------------------->
        <!---------------TAB:   MONTH SAL------------------->
        <!---------------TAB:   MONTH SAL------------------->
        <!---------------TAB:   MONTH SAL------------------->

            <BaseTab :name="$t('MONTH SAL')" :eager="false">
                <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                    <v-col cols="12" >
                        <!---------------EXPANSION - PANEL :    PROCESS ------------------->
                        <!---------------EXPANSION - PANEL :    PROCESS ------------------->
                        <!---------------EXPANSION - PANEL :    PROCESS ------------------->
                        <!---------------EXPANSION - PANEL :    PROCESS ------------------->

                        <v-expansion-panels  :disabled="disabled_panel" multiple >
                            <v-expansion-panel style="background-color: aliceblue" >
                                <v-row no-gutters class="px-2 py-0 pb-0 pt-0">
                                    <v-col cols="12" lg="1" class="px-0 py-0 pb-0">    
                                        <v-expansion-panel-header style="color:#038cfc ;font-weight:bold; font-size:large" class="pa-0 ma-0 pl-5">PROCESS</v-expansion-panel-header> 
                                    </v-col>
                                     <v-col cols="12" lg="11" class="px-0 py-1 pb-0"> 
                                        <v-expansion-panel-content >
                                            <v-row no-gutters class="px-2 py-0 pb-0 pt-0" justify="center" align="center">
                                                <v-col cols="12" lg="12" class="px-0 py-0">
                                                    <v-row no-gutters>
                                                        <v-col cols="12" lg="1"  class="px-1 py-0"></v-col>
                                                        <v-col cols="12" lg="4"  class="px-1 py-0">
                                                            <v-row no-gutters>
                                                                <v-col cols="12" md="6"  class="px-1 py-0">
                                                                    <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Location')" :lstData="locList" v-model="selectedLoc"  
                                                                    prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                                                    @click:prepend-inner="openLocList"> </BaseSelect>                      
                                                                </v-col>

                                                                <v-col cols="12" md="6" class="px-1 py-0"> 
                                                                    <BaseDatePicker default month v-model="selectedApplyMonth" outlined  :label="$t('month')"  class="px-0" :readonly="isInProcessing" :clearable="false"></BaseDatePicker>
                                                                </v-col>
                                                            </v-row>
                                                        </v-col>

                                                        <v-col cols="12" lg="2"  class="px-1 py-0">
                                                            <v-row no-gutters>
                                                                <v-col cols="12" md="9"  class="px-1 py-0">
                                                                    <BaseInput :outlined="true" :clearable="false"  :label="$t('emp id')" v-model="selectedEmp"  readonly
                                                                    @click='onselectEmployee'></BaseInput>                        
                                                                </v-col>

                                                                <v-col cols="12" md="3" class="px-0 py-0" >
                                                                    <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')"  @onclick="selectedEmp = '';"  :disabled="isInProcessing" />
                                                                </v-col>
                                                            </v-row>
                                                        </v-col>
                                                        
                                                        <v-col cols="12" lg="3"  class="px-1 py-0">
                                                            <BaseSelect :outlined="true" null   item-value="CODE" item-text="NAME" :label="$t('salary_period')"   :lstData="salaryPeriodList" v-model="selectedSalaryPeriod" ></BaseSelect>                
                                                        </v-col>

                                                        <v-col cols="12" lg="2"  class="px-1 py-0">
                                                            <v-col cols="12" md="12"  class="px-1 py-0">
                                                                <v-row>  <v-spacer></v-spacer>                                                          
                                                                <table width="80%" height= "100%" cellspacing="0" cellspading="0">
                                                                                <tr>
                                                                                    <td>
                                                                                        <BaseButton btn_type="icon" large icon_type="process" :btn_text="$t('process')" @onclick="onProcessConfirm('PROCESS',onProcess)" v-bind:disabled.sync="isProcessing"/>
                                                                                    </td>
                                                                                    <td>
                                                                                        <BaseButton btn_type="icon" large icon_type="delete" :btn_text="$t('delete')"  @onclick="onProcessConfirm('DELETE_DATE',onDelete)" v-bind:disabled.sync="isProcessing" />
                                                                                    </td>
                                                                                </tr>
                                                                </table>
                                                                </v-row>
                                                            </v-col>  
                                                        </v-col>
                                                    </v-row>  
                                                </v-col>    
                                            </v-row>
                                        </v-expansion-panel-content>
                                     </v-col>
                                </v-row>    
                            </v-expansion-panel>
                        </v-expansion-panels>
                    </v-col>
                </v-row>

<!---------------->            
                <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList2" v-model="selectedOrg2"  
                                        v-on:change="searchWorkGroupByOrg2" prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                        @click:prepend-inner="openOrgList2"> </BaseSelect>                      
                            </v-col>

                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Work group')"   :lstData="wgList2" v-model="selectedGroup2" ></BaseSelect>                
                            </v-col>
                        </v-row>  
                    </v-col>


                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('position')" :lstData="positionList2" v-model="selectedPosition2" > </BaseSelect>          
                            </v-col>

                             <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList2" v-model="selectedStatus2"> </BaseSelect>          
                            </v-col>
                        </v-row>  
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                                <v-col cols="12" md="6"  class="px-1 py-0">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('employee_type')" :lstData="employeeTypeList2" v-model="selectedEmployeeType2" > </BaseSelect>
                                </v-col>

                                <v-col cols="12" md="6"  class="px-1 py-0">
                                    <BaseInput :outlined="true" :clearable="false"  :label="$t('search_name_id')" v-model="searchText2"  ></BaseInput> 
                                </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                        <v-col cols="12" md="10"  class="px-1 py-0">
                        <v-row>
                            <v-spacer></v-spacer>
                            <table width="80%" height= "100%" cellspacing="0" cellspading="0">
                                            <tr>
                                                <td>
                                                    <BaseButton btn_type="icon" medium icon_type="search" :btn_text="$t('search')" @onclick="onSearch2" v-bind:disabled.sync="isProcessing"/>
                                                </td>
                                                <td>
                                                    <BaseButton btn_type="icon" medium icon_type="save" :btn_text="$t('save')"  @onclick="onProcessConfirm('SAVE_DATA',onSave2)" v-bind:disabled.sync="isProcessing" />
                                                </td>
                                                <td>
                                                    <BaseButton btn_type="default" medium icon_type="get" :btn_text="$t('get_incentive')" @onclick="onProcessConfirm('GET_DATA',onGetData)" v-bind:disabled.sync="isProcessing"  />
                                                </td>
                                            </tr>
                            </table>
                        </v-row>
                        </v-col>
                    </v-row>  
                    </v-col>
                </v-row>

              <!------------>
                
                <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedJoinFrom2" outlined  :label="$t('join_from')"  ></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedJoinTo2" outlined  :label="$t('join_to')"  ></BaseDatePicker>
                            </v-col>
                        </v-row>  
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedLeftFrom2" outlined  :label="$t('left_from')"  ></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedLeftTo2" outlined  :label="$t('left_to')" ></BaseDatePicker>
                            </v-col>
                        </v-row>   
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="12"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedConfirmDt2" outlined  :label="$t('confirm_dt')"  ></BaseDatePicker>
                            </v-col>
                        </v-row>   
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                        <v-spacer></v-spacer>
                        <v-col cols="12" md="10"  class="px-1 py-0">
                            <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="reportList2" v-model="selectedReport2"  > </BaseSelect>
                        </v-col>
                        <v-col cols="12" md="2"  class="px-1 py-0">                        
                            <BaseButton btn_type="icon" medium icon_type="excel" setList:btn_text="$t('print')" @onclick="onReport2"  />
                        </v-col>
                        </v-row>  
                    </v-col>

                </v-row>
            <!------------>
                <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6" class="px-1 py-0" > 
                                <BaseInput number :outlined="true" :clearable="false"  :label="$t('prod_level2_sal_from')" v-model="selectedProdSalFrom2"  ></BaseInput> 
                            </v-col>
                            <v-col cols="12" md="6" class="px-1 py-0" > 
                                <BaseInput number :outlined="true" :clearable="false"  :label="$t('prod_level2_sal_to')" v-model="selectedProdSalTo2"  ></BaseInput> 
                            </v-col>
                        </v-row>  
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="3" class="px-1 py-0" > 
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('cal')" :lstData="calculationList2" v-model="selectedCalculation2"> </BaseSelect>          
                            </v-col>
                            <v-col cols="12" md="7" class="px-1 py-0" > 
                                <BaseInput number :outlined="true" :clearable="false"  :label="$t('prod_level2_sal')" v-model="selectedSetProdSal2"  ></BaseInput> 
                            </v-col>
                            <v-col cols="12" md="2" class="px-1 py-0" > 
                                <v-row no-gutters>
                                    <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet2" v-bind:disabled.sync="isProcessing"/>
                                </v-row>
                            </v-col>
                        </v-row>  
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters> 
                            <v-col cols="12" md="12"  class="px-1 py-0">
                                <hr-import :label="$t('import_payment')" 
                                    :tempfile="'report/10/31/standard/tmp_1031150_prod_tab_month.xlsx'"
                                    :proc="'HR_UPD_1031150_MON_SAL_IMPORT'"
                                    :start_row="3"
                                    :add_param="imp_add_param3"
                                    :validate="imp_validate3">
                                </hr-import>
                            </v-col>
                        </v-row>   
                    </v-col>   

                    <v-col cols="12" lg="3" class="px-0 py-0">
                         <v-row no-gutters> 
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker  month default  v-model="selectedApplyMonth2" outlined  :label="$t('month')"  class="px-0" :readonly="isInProcessing" :clearable="false"></BaseDatePicker>
                            </v-col>
                         </v-row>
                    </v-col>

                </v-row>
              <!------------>


              <BaseGridView :headertype="1" ref='idGrid2' :height="limitHeight" :header="header1" :editable="true" ></BaseGridView>
              
            </BaseTab>

     </BaseTabs>
    
   <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onReturnEmp" :multiSelectMode="false"></employee-dialog>   
    <OrganizationDialog ref="orgDialog1" :height="400" @callback="callbackOrg1"></OrganizationDialog>
    <OrganizationDialog ref="orgDialog2" :height="400" @callback="callbackOrg2"></OrganizationDialog>
    <OrganizationDialog ref="locDialog" :height="400" @callback="callbackLoc"></OrganizationDialog>
   

    </v-container>  
</template> 



<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->
<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->
<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->
<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->
<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->
<!---------- ////////////////////////////   SCRIPT /////////////////////////////////---------------->


<script>

  import moment from "moment";
  import HRImport from '@/components/part/10/controls/hr_import.vue';
  import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
  import ActionConfirm from '@/components/dialog/ActionConfirmDialog';
  import OrganizationDialog from '@/components/dialog/OrganizationDialog.vue';
  import Swal from "sweetalert2/dist/sweetalert2.js";
  import "sweetalert2/src/sweetalert2.scss";


  export default {
    layout: 'default',
    middleware: 'user',

/////////////////////    COMPONENT   ////////////////////////////
/////////////////////    COMPONENT   ////////////////////////////

    components: {
        'hr-import' :HRImport , 
        'employee-dialog' :EmployeeDialog ,
        'action-confirm' : ActionConfirm,
        OrganizationDialog
        },

//////////////////////          DATA    ///////////////////////////
//////////////////////          DATA    ///////////////////////////

    data: () => ({

      employeeDialog:false,
      disabled_panel: false,
      isInProcessing:false,
      isProcessing:false,

      selectedStatus1:'A',
      statusList1:[],
      selectedStatus2:'A',
      statusList2:[],

      selectedNation1:'01',
      nationList1:[],
      selectedNation2:'01',
      nationList2:[],

      selectedOrg1: "",
      orgList1: [],
      selectedOrg2: "",
      orgList2: [],

      selectedGroup1:'ALL',
      wgList1:[],
      selectedGroup2:'ALL',
      wgList2:[],

      selectedCompany:"",
      companyList: [],
      
      searchText1:"",
      searchText2:"",

      reportList1:[],
      selectedReport1:"",
      reportList2:[],
      selectedReport2:"",

      regulationList1:[],
      regulationList2:[],
      selectedRegulation1:'ALL',
      selectedRegulation2:'ALL',

      selectedBegin1:"",
      selectedBegin2:"",
      selectedEnd1:"",
      selectedEnd2:"",

      positionList1:[],
      positionList2:[],
      selectedPosition1:'ALL',
      selectedPosition2:'ALL',

      selectedJoinFrom1:"",
      selectedJoinTo1:"",
      selectedLeftFrom1:"",
      selectedLeftTo1:"",

      selectedJoinFrom2:"",
      selectedJoinTo2:"",
      selectedLeftFrom2:"",
      selectedLeftTo2:"",

      selectedProdSalFrom1:null,
      selectedProdSalTo1:null,

      selectedProdSalFrom2:null,
      selectedProdSalTo2:null,

       selectedSetProdSal1:0,
       selectedSetProdSal2:0,

      selectedConfirmDt1:"",
      selectedConfirmDt2:"",

      employeeTypeList1:[],
      selectedEmployeeType1:'ALL',

      employeeTypeList2:[],
      selectedEmployeeType2:'ALL',

      calculationList1:[],
      calculationList2:[],
      selectedCalculation1:"=",
      selectedCalculation2:"=",

      imp_validate1: "",   //import
      imp_add_param1: [""],   //import

      imp_validate2: "",   //import
      imp_add_param2: [""],   //import

      imp_validate3: "",   //import
      imp_add_param3: [""],   //import

     

      selectedApplyMonth:"",
      selectedApplyMonth1:"",
      selectedApplyMonth2:"",

      salaryPeriodList:[],
      selectedSalaryPeriod:"",

      selectedSetColumn : "PROD_BASIC_SAL",

       selectedEmp:'',
    //    selectedEmpPK:null,

      locList:[],
      selectedLoc:"",

      sexList:[],
      
      header1:[],

      dsoProdSalCurrent:{
        type: 'grid',
        selpro: 'HR_SEL_1031150_PROD_SAL_CUR',
        updpro: 'HR_UPD_1031150_PROD_SAL_CUR',
        elname:[
          "_rowstatus", "THR_EMP_PK", 'PROD_BASIC_SAL', 'PROD_INCENTIVE_AMT','PROD_COEFFICIENT','PROD_LEVEL_ABC',
          'PROD_NO_OF_LINES','INCENT_YN','PROD_NOTE_SAL','PROD_PAYMENT'
        ],
      },

      dsoProdSalMonth:{
        type: 'grid',
        selpro: 'HR_SEL_1031150_MONTH_SALARY',
        updpro: 'HR_UPD_1031150_MONTH_SALARY',
        elname:[
          "_rowstatus", "THR_EMP_PK", 'SALARY_LEVEL2', 'CONFIRM_DT','NOXIOUS_ALLOW', 'PCCC_ALLOW','OSH_ALLOW','COEFFICIENT','LEVEL_ABC', 
          'NO_OF_LINES','INCENT_YN','REMARK_SAL',"WORK_MON",'PROD_PAYMENT'
        ],
      },

       dsoGetData: {
        type: 'process',
        updpro: 'HR_PRO_1031150_UPD_INCENTIVE',
      },

        dsoProcess:{
        type: 'process',
        updpro: 'HR_PRO_1031150_CRE_DEL_SAL_NB',
        // elname:[
        //   "_rowstatus", "PK", "THR_EMP_PK",'WORKING_TYPE','HANDLE_LINE','FROM_DT', 'TO_DT', 'NOTE'
        // ],
      },
    }),
    
///////////////////////////////     CREATE   //////////////////////////////
///////////////////////////////     CREATE   //////////////////////////////

     async created() {
          this.selectedCompany = this.user.TCO_COMPANY_PK;
          
        //   await this.getOrgList() ;
        this.prepareCommonData();
        // this.prepareCommonData2();
        let reportjs = require("./js/1031150.js");
          if(!!reportjs) {
                Object.assign(this, reportjs.default);
          }
          // this.prepareCommonData1();
    },

////////////////////////////           COMPUTE       /////////////////////////////////
////////////////////////////           COMPUTE       /////////////////////////////////

    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },

      limitHeight() { return this.windowHeight - 400 },
  
    },

////////////////////           MOUNTED      //////////////////////
////////////////////           MOUNTED      //////////////////////

    mounted() {
        // this.createHeader();
    },

///////////////////    WATCH  ///////////////////////
///////////////////    WATCH  ///////////////////////

    watch: {
        selectedApplyMonth1(value){

            this.imp_validate2 = "";
            this.imp_add_param2 = [value];

        
      },
       selectedApplyMonth2(value){

            this.imp_validate3 = "";
            this.imp_add_param3 = [value];

        
      }
    },

////////////////////////////           METHODS      /////////////////////////////////
////////////////////////////           METHODS      /////////////////////////////////

    methods: {

      async prepareCommonData(){
            
            this.getOrgList();

            this.selectedCompany = this.user.TCO_COMPANY_PK;
            let parentCodes = ["HR0009", "HR0022", "HR0017","HR0008","HR0010","HR0252","HR0029", 
                                "HR0007", "HR0030"] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany );
            // let listCommonCode = await this._getCommonCode2( parentCodes,  0 );
            

            this.nationList1 = listCommonCode[0];
            // this.nationList1.push({ CODE:'ALL', NAME:this.$t("select_all") });
            this.nationList1.push({ CODE:'ALL', NAME:this.$t("select_all") });

            this.nationList2 = listCommonCode[0];
            this.nationList2.push({ CODE:'ALL', NAME:this.$t("select_all") });

            this.statusList1 = listCommonCode[1];
            this.statusList1.push({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.statusList2 = listCommonCode[1];
            this.statusList2.push({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.employeeTypeList1 = listCommonCode[2];
            this.employeeTypeList1.push({ CODE:'0201', NAME:this.$t("Factory + Office") });  
            this.employeeTypeList1.push({ CODE:'0403', NAME:this.$t("Temp + Out") });  
            this.employeeTypeList1.push({ CODE:'040302', NAME:this.$t("Fact+Temp+Out") });  
            this.employeeTypeList1.push({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.employeeTypeList2 = listCommonCode[2];
            this.employeeTypeList2.push({ CODE:'0201', NAME:this.$t("Factory + Office") });  
            this.employeeTypeList2.push({ CODE:'0403', NAME:this.$t("Temp + Out") });  
            this.employeeTypeList2.push({ CODE:'040302', NAME:this.$t("Fact+Temp+Out") });  
            this.employeeTypeList2.push({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.positionList1 = listCommonCode[3];
            this.positionList1.push({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.positionList2 = listCommonCode[3];
            this.positionList2.push({ CODE:'ALL', NAME:this.$t("select_all") });  


            this.jobList1 = listCommonCode[4];
            this.jobList1.push({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.jobList2 = listCommonCode[4];
            this.jobList2.push({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.workingtypeList = listCommonCode[5];

            this.regulationList1 = listCommonCode[6];
            this.regulationList1.push({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.regulationList2 = listCommonCode[6];
            this.regulationList2.push({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.sexList = listCommonCode[7];

            this.salaryPeriodList = listCommonCode[8];
            this.selectedSalaryPeriod = this.salaryPeriodList.length > 0 ?  this.salaryPeriodList[0].CODE : this.selectedSalaryPeriod;
            
            this.wgList1 = await this._getWorkGroupByOrg(this.selectedOrg1);
            // this.wgList1 = await this._getWorkGroup(this.selectedCompany);
            this.wgList1.push({ PK: "ALL", TEXT: this.$t("select_all") });
            this.selectedGroup1 = this.wgList1.length > 0 ?  this.wgList1[0].PK : this.selectedGroup1;

             this.wgList2 = await this._getWorkGroupByOrg(this.selectedOrg2);
            // this.wgList2 = await this._getWorkGroup(this.selectedCompany);
            this.wgList2.push({ PK: "ALL", TEXT: this.$t("select_all") });
            this.selectedGroup2 = this.wgList2.length > 0 ?  this.wgList2[0].PK : this.selectedGroup2;

            this.calculationList1 =[{CODE:'+', NAME:this.$t("+")},{CODE:'=', NAME:this.$t("=")},{CODE:'%', NAME:this.$t("%")}];
            // this.selectedCalculation1 = this.calculationList1.length > 0 ?  this.calculationList1[0].PK : this.selectedCalculation1;

            this.calculationList2 =[{CODE:'+', NAME:this.$t("+")},{CODE:'=', NAME:this.$t("=")},{CODE:'%', NAME:this.$t("%")}];
            // this.selectedCalculation2 = this.calculationList2.length > 0 ?  this.calculationList2[0].PK : this.selectedCalculation2;

            this.locList = await this._getOrgByUser(this.user.PK);
            this.selectedLoc = this.locList.length > 0 ?  this.locList[0].PK : this.selectedLoc;

            // this.reportList1 = await this._getReportList( "1031150",  "CURRENT", this.selectedCompany );
            // this.reportList2 = await this._getReportList( "1031150",  "MONTH", this.selectedCompany );

            this.reportList1 = await this._getReportList( "1031150",  "CURRENT", "ALL" );
            this.reportList2 = await this._getReportList( "1031150",  "MONTH", "ALL"  );

            this.createHeader1();
      },

      async getOrgList() 
      {
        this.orgList1 = await this._getOrgByUser(this.user.PK);
        this.selectedOrg1 = this.orgList1.length > 0 ?  this.orgList1[0].PK : this.selectedOrg1;

        this.orgList2 = await this._getOrgByUser(this.user.PK);
        this.selectedOrg2 = this.orgList2.length > 0 ?  this.orgList2[0].PK : this.selectedOrg2;
      },

        async _getWorkGroupByOrg(p_tco_org_pk) {
            this._setSecondDBStstus();
            let res = await this.$axios.$post("dso/callproc", {
                // proc: "SEL_LIST_WG_BY_ORG",
                // para: [p_tco_company_pk, p_tco_org_pk],
                 proc: "HR_SEL_WG_BY_ORG", // nobland
                para: [p_tco_org_pk],
                _db2: this.SECOND_DB_YN
            });
            return res.data ? res.data : [];
        },

      async searchWorkGroupByOrg1 () {
            this.wgList1= [];
            this.wgList1 = await this._getWorkGroupByOrg( this.selectedOrg1);
            this.wgList1.push({ PK: "ALL", TEXT: this.$t("select_all") });
            this.selectedGroup1 = this.wgList1.length > 0 ?  this.wgList1[0].PK : this.selectedGroup1;
            
        },

        async searchWorkGroupByOrg2 () {
            this.wgList2= [];
            this.wgList2 = await this._getWorkGroupByOrg(this.selectedOrg2);
            this.wgList2.push({ PK: "ALL", TEXT: this.$t("select_all") });
            this.selectedGroup2 = this.wgList2.length > 0 ?  this.wgList2[0].PK : this.selectedGroup2;
            
        },

      
      openOrgList1(){
          this.$refs.orgDialog1.dialogIsShow = true;
         },

      openOrgList2(){
          this.$refs.orgDialog2.dialogIsShow = true;
        },

      callbackOrg1(data) {
          if(data) {
              this.selectedOrg1 = data.PK;
          }
        },

      callbackOrg2(data) {
          if(data) {
              this.selectedOrg2 = data.PK;

          }
        },

      createHeader1(){
          this.header1 =
              [
                  { title: ("organization"), field: "ORG_NM", editable: false, type: "", width: 140 },
                  { title: ("work_group"), field: "WORKGROUP_NM", editable: false, type: "", width: 140 },
                  { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", width: 140 },
                  { title: ("fullname"), field: "FULL_NAME", editable: false, type: "", width: 150 },
                  { title: ("join_dt"), field: "JOIN_DT", editable: false, type: "date", width: 150 },
                  { title: ("contract_type"), field: "CONTRACT_TYPE", editable: false, type: "", width: 100 },
                  { title: ("position"), field: "POSITION", editable: false, type: "", width: 200 },
                  { title: ("job"), field: "JOB", editable: false, type: "", width: 140 },
                  { title: ("level2"), field: "LEVEL2", editable: false, type: "", width: 140 },
                  { title: ("confirm_dt"), field: "CONFIRM_DT", editable: false, type: "date", width: 150 },
                  { title: ("basic_salary_prod"), field: "PROD_BASIC_SAL", editable: true, type: "number", width: 140 },
                  { title: ("noxious_allow"), field: "NOXIOUS_ALLOW", editable: false, type: "", width: 140 },
                  { title: ("PCCC_allow"), field: "PCCC_ALLOW", editable: false, type: "", width: 140 },
                  { title: ("OSH_allow"), field: "OSH_ALLOW", editable: false, type: "", width: 140 },
                  { title: ("coefficent"), field: "PROD_COEFFICIENT", editable: true, type: "number", width: 140 },
                  { title: ("level_ABC"), field: "PROD_LEVEL_ABC", editable: true, type: "", width: 140 },
                  { title: ("management_line"), field: "PROD_NO_OF_LINES", editable: true, type: "", width: 140 },
                  { title: ("incent_yn"), field: "INCENT_YN", editable: true, type: "boolean", width: 100 },
                  { title: ("note"), field: "PROD_NOTE_SAL", editable: true, type: "", width: 140 },
                  { title: ("payment_yn"), field: "PROD_PAYMENT", editable: true, type: "boolean", width: 100 },
              ];

           this.header2 =
              [
                  { title: ("organization"), field: "ORG_NM", editable: false, type: "", width: 140 },
                  { title: ("work_group"), field: "WORKGROUP_NM", editable: false, type: "", width: 140 },
                  { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", width: 140 },
                  { title: ("fullname"), field: "FULL_NAME", editable: false, type: "", width: 150 },
                  { title: ("join_dt"), field: "JOIN_DT", editable: false, type: "date", width: 150 },
                //   { title: ("contract_type"), field: "CONTRACT_TYPE", editable: false, type: "", width: 100 },
                  { title: ("position"), field: "POSITION", editable: false, type: "", width: 200 },
                  { title: ("job"), field: "JOB", editable: false, type: "", width: 140 },
                  { title: ("level2"), field: "SALARY_LEVEL2", editable: false, type: "", width: 140 },
                  { title: ("confirm_dt"), field: "CONFIRM_DT", editable: false, type: "date", width: 150 },
                //   { title: ("basic_salary_prod"), field: "PROD_BASIC_SAL", editable: true, type: "number", width: 140 },
                  { title: ("noxious_allow"), field: "NOXIOUS_ALLOW", editable: false, type: "", width: 140 },
                  { title: ("PCCC_allow"), field: "PCCC_ALLOW", editable: false, type: "", width: 140 },
                  { title: ("OSH_allow"), field: "OSH_ALLOW", editable: false, type: "", width: 140 },
                  { title: ("coefficent"), field: "COEFFICIENT", editable: true, type: "number", width: 140 },
                  { title: ("level_ABC"), field: "LEVEL_ABC", editable: true, type: "", width: 140 },
                  { title: ("management_line"), field: "NO_OF_LINES", editable: true, type: "", width: 140 },
                  { title: ("incent_yn"), field: "INCENT_YN", editable: true, type: "boolean", width: 100 },
                  { title: ("note"), field: "REMARK_SAL", editable: true, type: "", width: 140 },
                  { title: ("payment_yn"), field: "PROD_PAYMENT", editable: true, type: "boolean", width: 100 },
                  { title: ("mode_dt"), field: "MODE_DT", editable: true, type: "", width: 140 },

              ];   
      },

     

      




/////////////////////   TAB: CURRENT SAL      -----SEARCH1 ------ SAVE1 ------- SET    /////////////////////////
/////////////////////   TAB: CURRENT SAL      -----SEARCH1 ------ SAVE1 ------- SET   /////////////////////////
/////////////////////   TAB: CURRENT SAL      -----SEARCH1 ------ SAVE1 ------- SET  /////////////////////////

     
   

       onSearch1() {
        let paramSearch1 = [this.selectedCompany, this.selectedOrg1,this.selectedGroup1, 
                            this.selectedPosition1, this.searchText1, this.selectedStatus1, this.selectedJoinFrom1, this.selectedJoinTo1,
                            this.selectedLeftFrom1, this.selectedLeftTo1, this.selectedProdSalFrom1, this.selectedProdSalTo1,
                            this.selectedConfirmDt1, this.selectedEmployeeType1
                            ];
    
        this.dsoProdSalCurrent.para = paramSearch1;
        this.$refs.idGrid1.onSearch(this.dsoProdSalCurrent);
        this.$refs.idGrid1.resizeColumns();

        
       },

/////////////////////////////////////////////////////////////////   

      onSave1() {
        let paramSearch1 = [this.selectedCompany, this.selectedOrg1,this.selectedGroup1, 
                            this.selectedPosition1, this.searchText1, this.selectedStatus1, this.selectedJoinFrom1, this.selectedJoinTo1,
                            this.selectedLeftFrom1, this.selectedLeftTo1, this.selectedProdSalFrom1, this.selectedProdSalTo1,
                            this.selectedConfirmDt1, this.selectedEmployeeType1
                            ];
    
        this.dsoProdSalCurrent.para = paramSearch1;
        this.$refs.idGrid1.onSave(this.dsoProdSalCurrent);
        this.$refs.idGrid1.resizeColumns();
        

      },
/////////////////////////////////////////////////////////////////   
  
    onSet1(){
            let dataList =  [...this.$refs.idGrid1.getData()];
            let selectedIndex = this.$refs.idGrid1.onSelectedIndex();

            if(dataList.length===0) {
                this.showNotification("warning", this.$t("no_data"), '');
                return;
            }

            if (!selectedIndex){
                this.showNotification("warning", this.$t("no_row_selected"), '');
                return;
            }

            if(selectedIndex && !Array.isArray(selectedIndex))  {
                selectedIndex = [selectedIndex];
            }
            
            for(let i =0; i< dataList.length; i++) {
              if(selectedIndex.some( q => q == i )) {
                let data = dataList[i];
                let from = this.isNullOrEmpty(this.selectedProdSalFrom1) ?  -9999999999999 : this.selectedProdSalFrom1;
                let to = this.isNullOrEmpty(this.selectedProdSalTo1) ?  9999999999999 : this.selectedProdSalTo1;

                if(   this.isNullOrEmpty(this.selectedProdSalFrom1) &&    this.isNullOrEmpty(this.selectedProdSalTo1)   ) {
                    from = -9999999999999;
                    to = 9999999999999;
                }

                if((!!data[this.selectedSetColumn] && data[this.selectedSetColumn] >= from && data[this.selectedSetColumn] <= to)   || (data[this.selectedSetColumn] == null && from <=0 && to >=0 )) {
                    let val = !!data[this.selectedSetColumn] ? data[this.selectedSetColumn] : 0;
                    let setval = !!this.selectedSetProdSal1  ? this.selectedSetProdSal1 : 0;
                    switch(this.selectedCalculation1) {
                        case '=' : {
                            data[this.selectedSetColumn] = setval;
                            break;
                        }
                        case '+' : {
                            data[this.selectedSetColumn] = val + setval;
                            break;
                        }
                        case '%' : {
                            data[this.selectedSetColumn] = val + (val * setval / 100) ;
                            break;
                        }
                    }
                    data._rowstatus = data._rowstatus !== "i" ? "u" : data._rowstatus;  
                }
              }
            }

            this.$refs.idGrid1.setDataSource(dataList);
        },

     isNullOrEmpty(str){
            return str == null || str == "";
        },


/////////////////////   TAB: MONTH SAL    -----PROCESS  /////////////////////////
/////////////////////   TAB: MONTH SAL      -----PROCESS  /////////////////////////
/////////////////////   TAB: MONTH SAL      -----PROCESS /////////////////////////

     async onProcess(){
          this.isProcessing = true;
          let param = [ 'NEW',this.selectedApplyMonth, this.selectedEmp, this.selectedLoc,this.selectedSalaryPeriod ];
          this.dsoProcess.para = param;
          await this._dsoCall(this.dsoProcess, 'process', true);
          this.isProcessing = false;
      },

       async onDelete(){
          this.isProcessing = true;
          let param = [ 'DEL',this.selectedApplyMonth, this.selectedEmp, this.selectedLoc,this.selectedSalaryPeriod ];
          this.dsoProcess.para = param;
          await this._dsoCall(this.dsoProcess, 'process', true);
          this.isProcessing = false;
      },


    onselectEmployee(){
            this.$refs.employeeDialog.dialogIsShow = true;
      },
    onReturnEmp(data){
        if(!!!data) return;
        
        if( !Array.isArray(data))
        {
          this.selectedEmp = data.EMP_ID ;
        
        } else {
          data = data[0];
          this.selectedEmp = data.EMP_ID 
        }
      },

    openLocList(){
            this.$refs.locDialog.dialogIsShow = true;
        },
     callbackLoc(data) {
          if(data) {
              this.selectedLoc = data.PK;
          }
        },

/////////////////////   TAB: MONTH SAL    -----SEARCH2 ------ SAVE2 ------- GET INCENTIVE ----------- ONSET2  /////////////////////////
/////////////////////   TAB: MONTH SAL      -----SEARCH2 ------ SAVE2 -------  GET INCENTIVE ----------- ONSET2  /////////////////////////
/////////////////////   TAB: MONTH SAL      -----SEARCH2 ------ SAVE2 -------  GET INCENTIVE ----------- ONSET2 /////////////////////////


      onSearch2() {
         let paramSearch2 = [this.selectedCompany, this.selectedOrg2,this.selectedGroup2, 
                            this.selectedPosition2, this.searchText2, this.selectedStatus2, this.selectedJoinFrom2, this.selectedJoinTo2,
                            this.selectedLeftFrom2, this.selectedLeftTo2, this.selectedProdSalFrom2, this.selectedProdSalTo2,
                            this.selectedConfirmDt2,  this.selectedApplyMonth2, this.selectedEmployeeType2,
                            ];

        this.dsoProdSalMonth.para = paramSearch2;
        this.$refs.idGrid2.onSearch(this.dsoProdSalMonth);
        this.$refs.idGrid2.resizeColumns();

       },

/////////////////////////////////////////////////////////////////   

      onSave2() {
         let paramSearch2 = [this.selectedCompany, this.selectedOrg2,this.selectedGroup2, 
                            this.selectedPosition2, this.searchText2, this.selectedStatus2, this.selectedJoinFrom2, this.selectedJoinTo2,
                            this.selectedLeftFrom2, this.selectedLeftTo2, this.selectedProdSalFrom2, this.selectedProdSalTo2,
                            this.selectedConfirmDt2,  this.selectedApplyMonth2, this.selectedEmployeeType2,
                            ];
    
        this.dsoProdSalMonth.para = paramSearch2;
        this.$refs.idGrid2.onSave(this.dsoProdSalMonth);
        this.$refs.idGrid2.resizeColumns();
        

      },       

/////////////////////////////////////////////////////////////////  

      async onGetData(){
          this.isProcessing = true;
          let param = [ this.selectedCompany,this.selectedApplyMonth2, this.selectedOrg2];
          this.dsoGetData.para = param;
          await this._dsoCall(this.dsoGetData, 'process', true);
          this.isProcessing = false;
           
      },

/////////////////////////////////////////////////////////////////  

       async onSet2() {
        let dataList =  [...this.$refs.idGrid2.getData()];
            let selectedIndex = this.$refs.idGrid2.onSelectedIndex();

            if(dataList.length===0) {
                this.showNotification("warning", this.$t("no_data"), '');
                return;
            }

            if (!selectedIndex){
                this.showNotification("warning", this.$t("no_row_selected"), '');
                return;
            }

            if(selectedIndex && !Array.isArray(selectedIndex))  {
                selectedIndex = [selectedIndex];
            }
            
            for(let i =0; i< dataList.length; i++) {
              if(selectedIndex.some( q => q == i )) {
                let data = dataList[i];
                let from = this.isNullOrEmpty(this.selectedProdSalFrom2) ?  -9999999999999 : this.selectedProdSalFrom2;
                let to = this.isNullOrEmpty(this.selectedProdSalTo2) ?  9999999999999 : this.selectedProdSalTo2;

                if(   this.isNullOrEmpty(this.selectedProdSalFrom2) &&    this.isNullOrEmpty(this.selectedProdSalTo2)   ) {
                    from = -9999999999999;
                    to = 9999999999999;
                }

                if((!!data[this.selectedSetColumn] && data[this.selectedSetColumn] >= from && data[this.selectedSetColumn] <= to)   || (data[this.selectedSetColumn] == null && from <=0 && to >=0 )) {
                    let val = !!data[this.selectedSetColumn] ? data[this.selectedSetColumn] : 0;
                    let setval = !!this.selectedSetProdSal2  ? this.selectedSetProdSal2 : 0;
                    switch(this.selectedCalculation2) {
                        case '=' : {
                            data[this.selectedSetColumn] = setval;
                            break;
                        }
                        case '+' : {
                            data[this.selectedSetColumn] = val + setval;
                            break;
                        }
                        case '%' : {
                            data[this.selectedSetColumn] = val + (val * setval / 100) ;
                            break;
                        }
                    }
                    data._rowstatus = data._rowstatus !== "i" ? "u" : data._rowstatus;  
                }
              }
            }

            this.$refs.idGrid2.setDataSource(dataList);
    
     },
      

/////////////////////////-----------REPORT----------//////////////////////////////////
/////////////////////////-----------REPORT----------//////////////////////////////////
/////////////////////////-----------REPORT----------//////////////////////////////////


      async onReport1(){
        let report_no = this.selectedReport1;
        let reportInfo = this.reportList1.find(x => x.CODE === report_no);
        let join_from = this.selectedJoinFrom1.replace(/[^0-9]/g, "");
        let join_to = this.selectedJoinTo1.replace(/[^0-9]/g, "");
        let left_from = this.selectedLeftFrom1.replace(/[^0-9]/g, "");
        let left_to = this.selectedLeftTo1.replace(/[^0-9]/g, "");
        let confirm_dt = this.selectedConfirmDt1.replace(/[^0-9]/g, "");

        let paramSearch1 = [this.selectedCompany, this.selectedOrg1,this.selectedGroup1, 
                            this.selectedPosition1, this.searchText1, this.selectedStatus1, join_from, join_to,
                            left_from, left_to, this.selectedProdSalFrom1, this.selectedProdSalTo1,
                            confirm_dt, this.selectedEmployeeType1
                            ];
        
        await this.print(this, reportInfo, paramSearch1 );
 
      },

///////////////////////////////////////////////////

      async onReport2(){
        let report_no = this.selectedReport2;
        let reportInfo = this.reportList2.find(x => x.CODE === report_no);
        let begin_dt = this.selectedBegin2.replace(/[^0-9]/g, "");
        let end_dt = this.selectedEnd1.replace(/[^0-9]/g, "");

        let paramSearch2 = [this.selectedCompany, this.selectedOrg2,this.selectedGroup2, 
                            this.selectedPosition2, this.searchText2, this.selectedStatus2, this.selectedJoinFrom2, this.selectedJoinTo2,
                            this.selectedLeftFrom2, this.selectedLeftTo2, this.selectedProdSalFrom2, this.selectedProdSalTo2,
                            this.selectedConfirmDt2,  this.selectedApplyMonth2, this.selectedEmployeeType2,
                            ];
        
        await this.print(this, reportInfo, paramSearch2 );

      },

////////////////////////////////////////////////////////////////////////

        
    }
  }
</script>






