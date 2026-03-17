<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize">
        
         <BaseTabs>
        <!---------------TAB:   CURRENT SAL ------------------->
        <!---------------TAB:   CURRENT SAL ------------------->
        <!---------------TAB:   CURRENT SAL ------------------->
        <!---------------TAB:   CURRENT SAL ------------------->

            <BaseTab :name="$t('CURRENT SAL')" :eager="false">
                <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="12"  class="px-1 py-0">
                                <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList1" v-model="selectedOrg1"  
                                        v-on:change="searchWorkGroupByOrg1" prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                        @click:prepend-inner="openOrgList1"> </BaseSelect>                      
                            </v-col>
                        </v-row>  
                    </v-col>


                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="12"  class="px-1 py-0">
                                <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Work group')"   :lstData="wgList1" v-model="selectedGroup1" ></BaseSelect>                
                            </v-col>
                        </v-row>  
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="12"  class="px-1 py-0">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('employee_type')" :lstData="employeeTypeList1" v-model="selectedEmployeeType1" > </BaseSelect>
                            </v-col>
                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                        <v-col cols="12" md="10"  class="px-1 py-0">
                        <v-row>
                            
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
                                <v-col cols="12" md="6"  class="px-1 py-0">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList1" v-model="selectedStatus1"> </BaseSelect>          
                                </v-col>
                                <v-col cols="12" md="6"  class="px-1 py-0">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList1" v-model="selectedNation1"> </BaseSelect>          
                                </v-col>

                        </v-row>
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="12"  class="px-1 py-0">
                                                <BaseInput :outlined="true" :clearable="false"  :label="$t('search_name_id')" v-model="searchText1"  ></BaseInput> 
                            </v-col>
                           
                        </v-row> 
                    </v-col>

                </v-row>
            <!------------>
                <v-row no-gutters class="px-2 py-1" justify="center" align="center">

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="12" class="px-1 py-0" > 
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('')" :lstData="setList1" v-model="selectedSetColumn1"> </BaseSelect>          
                            </v-col>
                        </v-row>  
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6" class="px-1 py-0" > 
                                <BaseInput number :outlined="true" :clearable="false"  :label="$t('from_value')" v-model="selectedSalAllowFrom1"  ></BaseInput> 
                            </v-col>
                            <v-col cols="12" md="6" class="px-1 py-0" > 
                                <BaseInput number :outlined="true" :clearable="false"  :label="$t('to_value')" v-model="selectedSalAllowTo1"  ></BaseInput> 
                            </v-col>
                        </v-row>  
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="3" class="px-1 py-0" > 
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('cal')" :lstData="calculationList1" v-model="selectedCalculation1"> </BaseSelect>          
                            </v-col>
                            <v-col cols="12" md="7" class="px-1 py-0" > 
                                <BaseInput number :outlined="true" :clearable="false"  :label="$t('set value')" v-model="selectedSetSalAllow1"  ></BaseInput> 
                            </v-col>
                            <v-col cols="12" md="2" class="px-1 py-0" > 
                                <v-row no-gutters>
                                    <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set salary')" @onclick="onSet1" v-bind:disabled.sync="isProcessing"/>
                                </v-row>
                            </v-col>
                        </v-row>  
                    </v-col>


                    <v-col cols="12" lg="3" class="px-0 py-0">
                                 <v-row no-gutters>
                                    <v-col cols="12" md="6"  class="px-1 py-0">
                                            <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('position')" :lstData="positionList1" v-model="selectedPosition1" > </BaseSelect>          
                                    </v-col>
                                    <v-col cols="12" md="6"  class="px-1 py-0">
                                                <BaseDatePicker null v-model="selectedConfirmDt1" outlined  :label="$t('confirm_dt')"  ></BaseDatePicker>
                                    </v-col>
                                </v-row> 
                    </v-col>   

                    <v-col cols="12" lg="3" class="px-0 py-0"></v-col>

                </v-row>
            <!------------>
              <BaseGridView :headertype="1" ref='idGrid1' :height="limitHeight" :header="header1" :editable="true" @cellClick="openOrgGridList1" ></BaseGridView>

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
                                <v-row no-gutters class="px-2 py-0 pb-0 pt-2">
                                    <v-col cols="12" lg="1" class="px-0 py-0 pb-0">    
                                        <v-expansion-panel-header style="color:#038cfc ;font-weight:bold; font-size:large" class="pa-0 ma-0 pl-5">PROCESS</v-expansion-panel-header> 
                                    </v-col>
                                     <v-col cols="12" lg="11" class="px-0 py-1 pb-0"> 
                                        <v-expansion-panel-content >
                                            <v-row no-gutters class="px-2 py-0 pb-0 pt-0" justify="center" align="center">
                                                <v-col cols="12" lg="12" class="px-0 py-0">
                                                    <v-row no-gutters>
                                                        <!-- <v-col cols="12" lg="1"  class="px-1 py-0"></v-col> -->
                                                        <v-col cols="12" lg="4"  class="px-1 py-0">
                                                            <v-row no-gutters>
                                                                <v-col cols="12" md="6"  class="px-1 py-0">
                                                                    <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Location')" :lstData="locList" v-model="selectedLoc"  
                                                                    prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                                                    @click:prepend-inner="openLocList"> </BaseSelect>                      
                                                                </v-col>

                                                                <v-col cols="12" md="6" class="px-1 py-0"> 
                                                                    <BaseDatePicker default month v-model="selectedMonth1" outlined  :label="$t('month')"  class="px-0" :readonly="isInProcessing" :clearable="false"></BaseDatePicker>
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
                                                        
                                                        <v-col cols="12" lg="2"  class="px-1 py-0">
                                                            <BaseSelect :outlined="true" null   item-value="CODE" item-text="NAME" :label="$t('salary_period')"   :lstData="salaryPeriodList" v-model="selectedSalaryPeriod" ></BaseSelect>                
                                                        </v-col>

                                                        <v-col cols="12" lg="4"  class="px-1 py-0">
                                                            <v-col cols="12" md="12"  class="px-1 py-0">
                                                                <v-row>  
                                                                <!-- <v-spacer></v-spacer>                                                           -->
                                                                <table width="80%" height= "100%" cellspacing="0" cellspading="0">
                                                                                <tr>
                                                                                    <td>
                                                                                            <span style="font-weight: bold; color:Tomato " >&nbsp; &nbsp; &nbsp;
                                                                                                    {{selectedData  == 'EXISTED' ?  $t('EXISTED') :  (selectedData  == 'NO_DATA' ? $t('NO_DATA') : $t('' ) )  }}
                                                                                                    &nbsp; &nbsp; &nbsp; 
                                                                                            </span> 
                                                                                    </td>
                                                                                    <td>
                                                                                            <span style="font-weight: bold; color:Tomato " >&nbsp; &nbsp; &nbsp;
                                                                                                    {{selectedCloseYN  == 'CLOSED' ?  $t('CLOSE') :  (selectedCloseYN  == 'OPENING' ? $t('OPEN') : $t('not_exists' ) )  }}
                                                                                                    &nbsp; &nbsp; &nbsp; 
                                                                                            </span> 
                                                                                    </td>
                                                                                    <td>
                                                                                        <BaseButton btn_type="icon" large icon_type="process" :btn_text="$t('process')" @onclick="onProcessConfirm('PROCESS',onProcess)" v-bind:disabled.sync="isProcessing"/>
                                                                                    </td>
                                                                                    <td><span> &nbsp; &nbsp; &nbsp; &nbsp; </span></td>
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
                            <v-col cols="12" md="12"  class="px-1 py-0">
                                <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList2" v-model="selectedOrg2"  
                                        v-on:change="searchWorkGroupByOrg2" prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                        @click:prepend-inner="openOrgList2"> </BaseSelect>                      
                            </v-col>

                        </v-row>  
                    </v-col>


                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Work group')"   :lstData="wgList2" v-model="selectedGroup2" ></BaseSelect>                
                            </v-col>

                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('position')" :lstData="positionList2" v-model="selectedPosition2" > </BaseSelect>          
                            </v-col>

                        </v-row>  
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                             <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList2" v-model="selectedStatus2"> </BaseSelect>          
                            </v-col>

                            <v-col cols="12" md="6"  class="px-1 py-0">
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList2" v-model="selectedNation2"> </BaseSelect>          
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
                                                    <BaseButton btn_type="icon" large icon_type="search" :btn_text="$t('search')" @onclick="onSearch2" v-bind:disabled.sync="isProcessing"/>
                                                </td>
                                                <td>
                                                    <BaseButton btn_type="icon" large icon_type="save" :btn_text="$t('save')"  @onclick="onProcessConfirm('SAVE_DATA',onSave2)" :disabled="selectedCloseYN=='CLOSED' || selectedCloseYN == null || isProcessing"  />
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
                                    <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('employee_type')" :lstData="employeeTypeList2" v-model="selectedEmployeeType2" > </BaseSelect>
                            </v-col>

                        </v-row>   
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="12"  class="px-1 py-0">
                                    <BaseInput :outlined="true" :clearable="false"  :label="$t('search_name_id')" v-model="searchText2"  ></BaseInput> 
                            </v-col>
                        </v-row>  
                    </v-col>

                </v-row>
            <!------------>
                <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="12" class="px-1 py-0" > 
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('')" :lstData="setList2" v-model="selectedSetColumn2"> </BaseSelect>          
                            </v-col>
                        </v-row>  
                    </v-col>
                    
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="6" class="px-1 py-0" > 
                                <BaseInput number :outlined="true" :clearable="false"  :label="$t('from_value')" v-model="selectedProdSalFrom2"  ></BaseInput> 
                            </v-col>
                            <v-col cols="12" md="6" class="px-1 py-0" > 
                                <BaseInput number :outlined="true" :clearable="false"  :label="$t('to_value')" v-model="selectedProdSalTo2"  ></BaseInput> 
                            </v-col>
                        </v-row>  
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="3" class="px-1 py-0" > 
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('cal')" :lstData="calculationList2" v-model="selectedCalculation2"> </BaseSelect>          
                            </v-col>
                            <v-col cols="12" md="7" class="px-1 py-0" > 
                                <BaseInput number :outlined="true" :clearable="false"  :label="$t('set_sal')" v-model="selectedSetProdSal2"  ></BaseInput> 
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
                             <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedConfirmDt2" outlined  :label="$t('confirm_dt')"  ></BaseDatePicker>
                            </v-col>
                             <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker  month default  v-model="selectedMonth1" outlined  :label="$t('month')"  class="px-0" :readonly="isInProcessing" :clearable="false"></BaseDatePicker>
                            </v-col>
                         </v-row>
                    </v-col>

                </v-row>
              <!------------>

              <BaseGridView :headertype="1" ref='idGrid2' :height="limitHeight" :header="header2" :editable="true" ></BaseGridView>
               

            </BaseTab>

        <!---------------TAB:   FIXED INS SALARY IMPORT------------------->
        <!---------------TAB:   FIXED INS SALARY IMPORT------------------->
        <!---------------TAB:   FIXED INS SALARY IMPORT------------------->
        <!---------------TAB:   FIXED INS SALARY IMPORT------------------->

            <BaseTab :name="$t('FIXED INS SALARY IMPORT')" :eager="false">
                <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                        <v-col cols="12" lg="3" class="px-0 py-0">
                                    <v-row no-gutters> 
                                        <v-col cols="12" md="6"  class="px-1 py-0">
                                            <BaseDatePicker  month default  v-model="selectedMonth3" outlined  :label="$t('month')"  class="px-0" :readonly="isInProcessing" :clearable="false"></BaseDatePicker>
                                        </v-col>
                                    </v-row>
                        </v-col>

                         <v-col cols="12" lg="3" class="px-0 py-0">
                            <v-row no-gutters> 
                                <v-col cols="12" md="12"  class="px-1 py-0">
                                    <hr-import :label="$t('import_payment')" 
                                        :tempfile="'report/10/31/standard/tmp_1031020_Fixed_INS_Salary_nb.xlsx'"
                                        :proc="''"
                                        :start_row="4"
                                        :add_param="imp_add_param"
                                        :validate="imp_validate">
                                    </hr-import>
                                </v-col>
                            </v-row>   
                        </v-col>   
                </v-row>
            
            </BaseTab>

     </BaseTabs>
    
   <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onReturnEmp" :multiSelectMode="false"></employee-dialog>   
    <OrganizationDialog ref="orgDialog1" :height="400" @callback="callbackOrg1"></OrganizationDialog>
    <OrganizationDialog ref="orgDialog2" :height="400" @callback="callbackOrg2"></OrganizationDialog>

    <OrganizationDialog ref="orgDialogGrid1" :height="400" @callback="callbackOrgGrid1"></OrganizationDialog>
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

      wgGridList1:[],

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

      selectedSalAllowFrom1:null,
      selectedSalAllowTo1:null,

      selectedProdSalFrom2:null,
      selectedProdSalTo2:null,

       selectedSetSalAllow1:0,
       selectedSetProdSal2:0,
       setList1:[],
       selectedSetColumn1:null,
       allow2Level: 'N',

       selectedSetSalAllow2:0,
       selectedSetProdSal2:0,
       setList2:[],
       selectedSetColumn2:null,
       allow2Level_2:'N',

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

      salaryPeriodList:[],
      selectedSalaryPeriod:"",

       salaryStandard1: [], // HR0006
       allowanceList1: [], // HR0019
       salaryStandard2:[],
       allowanceList2:[],

       imp_validate: "",   //import
       imp_add_param: [""],   //import

       selectedEmp:'',
    //    selectedEmpPK:null,

        selectedMonth1:"",
        selectedMonth2:"",
        selectedMonth3:"",

        selectedCloseYN:null,
        selectedData:null,

      locList:[],
      selectedLoc:"",

      sexList:[],
      
      header1:[],
      header2:[],
      header3:[],

      dsoCurrent:{
        type: 'grid',
        selpro: 'HR_SEL_1031020_CURRENT_NB',
        updpro: 'HR_UPD_1031020_CURRENT_NB',
        elname:[
          "_rowstatus", "THR_EMP_PK", 'THR_WG_PK','ORG_NM','TCO_ORG_PK','ORG_DT',"TCO_ORG_PK_CU","ORG_DT_CU",'EMP_ID',
          'FULL_NAME','JOIN_DT','CONTRACT_TYPE',"PRO_SAL","LEVEL1_SAL",'BASIC_SAL','CONFIRM_DT','ALLOW_AMT1','ALLOW_AMT2',
          'ALLOW_AMT3','ALLOW_AMT4','ALLOW_AMT5','ALLOW_AMT6','POS_TYPE','POSITION_DT',"POS_TYPE_CU","POSITION_DT_CU",
            'JOB_TYPE','REMARK_SAL'
        ],
      },
              

      dsoMonth:{
        type: 'grid',
        selpro: 'HR_SEL_1031020_MONTH_SALARY_NB',
        updpro: 'HR_UPD_1031020_MONTH_SALARY_NB',
        elname:[
          "_rowstatus", "THR_EMP_PK", 'ORG_NM','WORKGROUP_NM','EMP_ID', 'FULL_NAME','JOIN_DT','POS_TYPE','JOB_TYPE',
          "SALARY_LEVEL1",'SALARY_LEVEL2','CONFIRM_DT', 'ALLOW_AMT1','ALLOW_AMT2', 'ALLOW_AMT3','ALLOW_AMT4','ALLOW_AMT5',
          'ALLOW_AMT6','REMARK_SAL',"WORK_MON","CLOSE_M_YN",'FIX_INS_SALARY_YN','INS_SALARY'
        ],
      },

       dsoCheckOpenClose:{
            type: 'process',
            updpro: 'HR_PRO_1031020_CHECK_MON_SAL',
      },

        dsoProcess:{
        type: 'process',
        updpro: 'HR_PRO_1031020_CRE_DEL_SAL_NB',
        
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
    

     selectedMonth1: function(value) {
            if(value) {
                this.onCheckOpenClose();
            }
        },
    },

////////////////////////////           METHODS      /////////////////////////////////
////////////////////////////           METHODS      /////////////////////////////////

    methods: {

      async prepareCommonData(){
            
            this.getOrgList();

            this.selectedCompany = this.user.TCO_COMPANY_PK;
            let parentCodes = ["HR0009", "HR0022", "HR0017","HR0008","HR0010","HR0252","HR0029", 
                                "HR0007", "HR0030","HR0019","HR0006"] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany );

            this.nationList1 = listCommonCode[0];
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
            
            // this.setList1  = listCommonCode[9];
            // this.setList1.unshift({ CODE:'A0', NAME:this.$t("level2 salary") }); 

            this.locList = await this._getOrgByUser(this.user.PK);
            this.selectedLoc = this.locList.length > 0 ?  this.locList[0].PK : this.selectedLoc;
            
            this.wgList1 = await this._getWorkGroupByOrg(this.selectedOrg1);
            this.wgList1.push({ PK: "ALL", TEXT: this.$t("select_all") });
            this.selectedGroup1 = this.wgList1.length > 0 ?  this.wgList1[0].PK : this.selectedGroup1;

            this.wgGridList1 = await this._getWorkGroup(this.selectedCompany);

             this.wgList2 = await this._getWorkGroupByOrg(this.selectedOrg2);
            // this.wgList2 = await this._getWorkGroup(this.selectedCompany);
            this.wgList2.push({ PK: "ALL", TEXT: this.$t("select_all") });
            this.selectedGroup2 = this.wgList2.length > 0 ?  this.wgList2[0].PK : this.selectedGroup2;

            this.calculationList1 =[{CODE:'+', NAME:this.$t("+")},{CODE:'=', NAME:this.$t("=")},{CODE:'%', NAME:this.$t("%")}];
            this.calculationList2 =[{CODE:'+', NAME:this.$t("+")},{CODE:'=', NAME:this.$t("=")},{CODE:'%', NAME:this.$t("%")}];
            
            this.salaryStandard1 = listCommonCode[10];
            this.salaryStandard2 = listCommonCode[10];
            let idx1 = this.salaryStandard1.findIndex(x => x.CODE == '22');
            let idx2 = this.salaryStandard2.findIndex(x => x.CODE == '22');
            this.allow2Level = this.salaryStandard1[idx1].VAL1;
            this.allow2Level_2 = this.salaryStandard2[idx2].VAL1;

            this.allowanceList1 =  listCommonCode[9];
            this.allowanceList2 =  listCommonCode[9];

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

      async onCheckOpenClose(){
            this.dsoCheckOpenClose.para = [this.selectedCompany, this.selectedMonth1, this.selectedOrg1];
            const result = await this._dsoCall(this.dsoCheckOpenClose, 'process', false)
            if(result) {
                const rtn = result[0];
                this.selectedCloseYN = rtn.CLOSE_YN;
                this.selectedData = rtn.P_DATA;
            } 
        },   

      openOrgList1(){
          this.$refs.orgDialog1.dialogIsShow = true;
         },

     openOrgGridList1(data){

        this.workingDataRow = data;
        if(data.column.datafield == 'ORG_NM') {
          this.workingDataRow = data.rowindex;
          this.$refs.orgDialogGrid1.dialogIsShow = true;
        
        }
          
         },

      openOrgList2(){
          this.$refs.orgDialog2.dialogIsShow = true;
        },

      callbackOrg1(data) {
          if(data) {
              this.selectedOrg1 = data.PK;
          }
        },

      callbackOrgGrid1(data){
        console.log("data",data);
                this.$refs.idGrid1.onSet("ORG_NM", data.TEXT, true, this.workingDataRow);
                this.$refs.idGrid1.onSet("TCO_ORG_PK", data.PK, true, this.workingDataRow);     
      },

      callbackOrg2(data) {
          if(data) {
              this.selectedOrg2 = data.PK;

          }
        },

      createHeader1(){

         this.setList1= [
            //   { CODE: "LEVEL1_SAL",  NAME: this.$t("level1_sal"), },
              { CODE: "BASIC_SAL",  NAME: this.$t("level2_sal"), },
          ];

        this.header1 =
              [
                  { title: ("work_group"), field: "THR_WG_PK", editable: true, type: "", width: 140,  
                            datasource: { KEY: 'CODE', VALUE:'NAME', data: this.wgGridList1} },
                  { title: ("org_pk"), field: "TCO_ORG_PK", editable: true, type: "", width: 140, visible:false },          
                  { title: ("organization"), field: "ORG_NM", editable: true, type: "", width: 140 },
                   { title: ("org_dt"), field: "ORG_DT", editable: true, type: "date", width: 140 },
                  { title: ("emp_id"), field: "EMP_ID", editable: true, type: "", width: 140 },
                  { title: ("fullname"), field: "FULL_NAME", editable: true, type: "", width: 150 },
                  { title: ("join_dt"), field: "JOIN_DT", editable: true, type: "date", width: 150 },
                  { title: ("contract_type"), field: "CONTRACT_TYPE", editable: true, type: "", width: 100 },
                  { title: ("level2"), field: "BASIC_SAL", editable: true, type: "", width: 140, format:"###,###,###,###.##" },
                   { title: ("confirm_dt"), field: "CONFIRM_DT", editable: true, type: "date", width: 150 },
              ];

            let loopAllow= 1;
            if( this.allow2Level == 'Y') loopAllow =2;

            for(let i = 0; i< loopAllow; i++)
            {
                let level = (i==0 && this.allow2Level== 'Y') ? ' LV1' : ( (i==1 && this.allow2Level== 'Y')  ? ' LV2' : '');
                this.allowanceList1.forEach( (x, idx) => {
                if( x.NUM1 === '1' )
                {
                    this.header1.push( { title: x.NAME + level ,  field: "ALLOW_AMT"+ (idx+1) + (this.allow2Level == 'Y' && i==0 ? '_L1' :''),  type: "", editable: true, width: 140, format:"###,###,###.##", isAdditionColumn: true}, )    ;                
                    this.setList1.push( { CODE: "ALLOW_AMT"+ (idx+1) + (this.allow2Level == 'Y' && i==0 ? '_L1' :''),  NAME: x.NAME + level } );
                }
                });
            }

            this.header1.push( { title: ("position_type"), field: "POS_TYPE", editable: true, type: "list", width: 200,
                                    datasource: { KEY: 'CODE', VALUE:'NAME', data: this.positionList1} });
            this.header1.push({ title: ("position_dt"), field: "POSITION_DT", editable: true, type: "date", width: 200 });   
            this.header1.push({ title: ("job"), field: "JOB_TYPE", editable: true, type: "list", width: 140,
                                    datasource: { KEY: 'CODE', VALUE:'NAME', data: this.jobList1} });                
            this.header1.push({ title: ("note"), field: "REMARK_SAL", editable: true, type: "", width: 140 });  

            this.$refs.idGrid1.Clear();


            /////////////////////////////////////////////////////////

            this.setList2= [
            //   { CODE: "LEVEL1_SAL",  NAME: this.$t("level1_sal"), },
              { CODE: "BASIC_SAL",  NAME: this.$t("level2_sal"), },
            ];

            this.header2 =
              [
                { title: ("organization"), field: "ORG_NM", editable: true, type: "", width: 140 },
                { title: ("work_group"), field: "WORKGROUP_NM", editable: true, type: "", width: 140 },
                { title: ("emp_id"), field: "EMP_ID", editable: true, type: "", width: 140 },
                { title: ("fullname"), field: "FULL_NAME", editable: true, type: "", width: 150 },
                { title: ("join_dt"), field: "JOIN_DT", editable: true, type: "date", width: 150 },
                { title: ("position_type"), field: "POS_TYPE", editable: true, type: "", width: 200 },
                { title: ("job"), field: "JOB_TYPE", editable: true, type: "", width: 140},
                { title: ("level2"), field: "SALARY_LEVEL2", editable: true, type: "", width: 140, format:"###,###,###,###.##" },
                { title: ("confirm_dt"), field: "CONFIRM_DT", editable: true, type: "date", width: 150 },
              ];

            let loopAllow2= 1;
            if( this.allow2Level_2 == 'Y') loopAllow =2;

            for(let i = 0; i< loopAllow2; i++)
            {
                let level = (i==0 && this.allow2Level_2== 'Y') ? ' LV1' : ( (i==1 && this.allow2Leve_2l== 'Y')  ? ' LV2' : '');
                this.allowanceList2.forEach( (x, idx) => {
                if( x.NUM1 === '1' )
                {
                    this.header2.push( { title: x.NAME + level ,  field: "ALLOW_AMT"+ (idx+1) + (this.allow2Leve_2l == 'Y' && i==0 ? '_L1' :''),  type: "", editable: true, width: 140, format:"###,###,###.##", isAdditionColumn: true}, )    ;                
                    this.setList2.push( { CODE: "ALLOW_AMT"+ (idx+1) + (this.allow2Level_2 == 'Y' && i==0 ? '_L1' :''),  NAME: x.NAME + level } );
                }
                });
            }
            this.header2.push({ title: ("note"), field: "REMARK_SAL", editable: true, type: "", width: 140 });  
            this.header2.push({ title: ("fixed_ins_salary"), field: "FIX_INS_SALARY_YN", editable: true, type: "boolean", width: 200 });               
            this.header2.push({ title: ("ins_salary"), field: "INS_SALARY", editable: true, type: "", width: 140 });  

            this.$refs.idGrid2.Clear();

        /////////////////////////////////////////////////////////
      
        // this.header3 =
        //       [
        //         { title: ("organization"), field: "ORG_NMM", editable: true, type: "", width: 140 },
        //           { title: ("work_group"), field: "THR_WG_PKK", editable: true, type: "", width: 140 },
        //           { title: ("emp_id"), field: "EMP_IDK", editable: true, type: "", width: 140 },
        //           { title: ("fullname"), field: "FULL_NAMEK", editable: true, type: "", width: 150 },
        //           { title: ("join_dt"), field: "JOIN_DTK", editable: true, type: "date", width: 150 },
        //           { title: ("position"), field: "POS_TYPEK", editable: true, type: "list", width: 200,
        //                             datasource: { KEY: 'CODE', VALUE:'NAME', data: this.positionList1} },
        //           { title: ("work_mon"), field: "WORK_MONK", editable: true, type: "", width: 200 },
        //           { title: ("ins_salary"), field: "INS_SALARYK", editable: true, type: "list", width: 140},
        //       ];

      },

     

      




/////////////////////   TAB: CURRENT SAL      -----SEARCH1 ------ SAVE1 ------- SET    /////////////////////////
/////////////////////   TAB: CURRENT SAL      -----SEARCH1 ------ SAVE1 ------- SET   /////////////////////////
/////////////////////   TAB: CURRENT SAL      -----SEARCH1 ------ SAVE1 ------- SET  /////////////////////////

     
   

       onSearch1() {
         let paramSearch1 = [this.selectedCompany, this.selectedOrg1,this.selectedGroup1, 
                            this.selectedPosition1, this.searchText1, this.selectedStatus1, this.selectedJoinFrom1, this.selectedJoinTo1,
                            this.selectedLeftFrom1, this.selectedLeftTo1, this.selectedSalAllowFrom1, this.selectedSalAllowTo1,
                            this.selectedConfirmDt1, this.selectedSetColumn1, this.selectedEmployeeType1
                            ];

        this.dsoCurrent.para = paramSearch1;
        this.$refs.idGrid1.onSearch(this.dsoCurrent);
        this.$refs.idGrid1.resizeColumns();
       },

/////////////////////////////////////////////////////////////////   

      onSave1() {
       let paramSearch1 = [this.selectedCompany, this.selectedOrg1,this.selectedGroup1, 
                            this.selectedPosition1, this.searchText1, this.selectedStatus1, this.selectedJoinFrom1, this.selectedJoinTo1,
                            this.selectedLeftFrom1, this.selectedLeftTo1, this.selectedSalAllowFrom1, this.selectedSalAllowTo1,
                            this.selectedConfirmDt1, this.selectedSetColumn1, this.selectedEmployeeType1
                            ];

        this.dsoCurrent.para = paramSearch1;
        this.$refs.idGrid1.onSave(this.dsoCurrent);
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
                let from = this.isNullOrEmpty(this.selectedSalAllowFrom1) ?  -9999999999999 : this.selectedSalAllowFrom1;
                let to = this.isNullOrEmpty(this.selectedSalAllowTo1) ?  9999999999999 : this.selectedSalAllowTo1;

                if(   this.isNullOrEmpty(this.selectedSalAllowFrom1) &&    this.isNullOrEmpty(this.selectedSalAllowTo1)   ) {
                    from = -9999999999999;
                    to = 9999999999999;
                }

                if((!!data[this.selectedSetColumn1] && data[this.selectedSetColumn1] >= from && data[this.selectedSetColumn1] <= to)   || (data[this.selectedSetColumn1] == null && from <=0 && to >=0 )) {
                    let val = !!data[this.selectedSetColumn1] ? data[this.selectedSetColumn1] : 0;
                    let setval = !!this.selectedSetSalAllow1  ? this.selectedSetSalAllow1 : 0;
                    switch(this.selectedCalculation1) {
                        case '=' : {
                            data[this.selectedSetColumn1] = setval;
                            break;
                        }
                        case '+' : {
                            data[this.selectedSetColumn1] = val + setval;
                            break;
                        }
                        case '%' : {
                            data[this.selectedSetColumn1] = val + (val * setval / 100) ;
                            break;
                        }
                    }
                    data._rowstatus = data._rowstatus !== "i" ? "u" : data._rowstatus;  
                }
              }
            }

            console.log("this.selectedSetColumn1", this.selectedSetColumn1)
            console.log(dataList);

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
          let param = [ 'NEW',this.selectedMonth1, this.selectedEmp, this.selectedLoc,this.selectedSalaryPeriod ];
          this.dsoProcess.para = param;
          await this._dsoCall(this.dsoProcess, 'process', true);
          this.isProcessing = false;
      },

       async onDelete(){
          this.isProcessing = true;
          let param = [ 'DEL',this.selectedMonth1, this.selectedEmp, this.selectedLoc,this.selectedSalaryPeriod ];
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

/////////////////////   TAB: MONTH SAL    -----SEARCH2 ------ SAVE2 ------- ----------- ONSET2  /////////////////////////
/////////////////////   TAB: MONTH SAL      -----SEARCH2 ------ SAVE2 -------   ----------- ONSET2  /////////////////////////
/////////////////////   TAB: MONTH SAL      -----SEARCH2 ------ SAVE2 -------   ----------- ONSET2 /////////////////////////


      onSearch2() {
         let paramSearch2 = [this.selectedCompany, this.selectedOrg2,this.selectedGroup2, 
                            this.selectedPosition2, this.searchText2, this.selectedStatus2, this.selectedJoinFrom2, this.selectedJoinTo2,
                            this.selectedLeftFrom2, this.selectedLeftTo2, this.selectedSalAllowFrom2, this.selectedSalAllowTo2,
                            this.selectedConfirmDt2, this.selectedMonth2, this.selectedSetColumn2, this.selectedEmployeeType2
                            ];

        this.dsoMonth.para = paramSearch2;
        this.$refs.idGrid2.onSearch(this.dsoMonth);
        this.$refs.idGrid2.resizeColumns();

       },

/////////////////////////////////////////////////////////////////   

      onSave2() {
         let paramSearch2 = [this.selectedCompany, this.selectedOrg2,this.selectedGroup2, 
                            this.selectedPosition2, this.searchText2, this.selectedStatus2, this.selectedJoinFrom2, this.selectedJoinTo2,
                            this.selectedLeftFrom2, this.selectedLeftTo2, this.selectedSalAllowFrom2, this.selectedSalAllowTo2,
                            this.selectedConfirmDt2, this.selectedMonth2, this.selectedSetColumn2, this.selectedEmployeeType2
                            ];
    
        this.dsoMonth.para = paramSearch2;
        this.$refs.idGrid2.onSave(this.dsoMonth);
        this.$refs.idGrid2.resizeColumns();
        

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

                if((!!data[this.selectedSetColumn1] && data[this.selectedSetColumn1] >= from && data[this.selectedSetColumn1] <= to)   || (data[this.selectedSetColumn] == null && from <=0 && to >=0 )) {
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
      
        
    }
  }
</script>






