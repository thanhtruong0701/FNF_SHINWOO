<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize" >
        
         <BaseTabs>
        <!---------------TAB:   CURRENT------------------->
        <!---------------TAB:   CURRENT------------------->
        <!---------------TAB:   CURRENT------------------->
        <!---------------TAB:   CURRENT------------------->

            <BaseTab :name="$t('CURRENT')" :eager="false">
              <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row no-gutters>
                    <v-col cols="12" md="12"  class="px-1 py-0">
                      <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('organization')" :lstData="orgList1" v-model="selectedOrg1"  
                                v-on:change="searchWorkGroupByOrg1"  prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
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
                        <v-col cols="12" md="6" class="px-1 py-0">
                            <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('Search by')" :lstData="selectList1" v-model="selectedList1" > </BaseSelect>
                        </v-col>
                      
                        <v-col cols="12" md="6" class="px-1 py-0" v-if="selectedList1 === 'NAME'"> 
                            <BaseInput :outlined="true" :clearable="false"  :label="$t('Name')" v-model="searchText1"  ></BaseInput> 
                        </v-col>

                        <v-col cols="12" md="6" class="px-1 py-0" v-if="selectedList1 === 'EMP_ID'"> 
                            <BaseInput :outlined="true" :clearable="false"  :label="$t('Emp_id')" v-model="searchText1"  ></BaseInput> 
                        </v-col>

                        <v-col cols="12" md="6" class="px-1 py-0" v-if="selectedList1 === 'CARD_ID'"> 
                            <BaseInput :outlined="true" :clearable="false"  :label="$t('Card_id')" v-model="searchText1"  ></BaseInput> 
                        </v-col>

                        <v-col cols="12" md="6" class="px-1 py-0" v-if="selectedList1 === 'PERSONAL_ID'"> 
                            <BaseInput :outlined="true" :clearable="false"  :label="$t('Personal_id')" v-model="searchText1"  ></BaseInput> 
                        </v-col>

                        <v-col cols="12" md="6" class="px-1 py-0" v-if="selectedList1 === 'OLD_CODE'"> 
                            <BaseInput :outlined="true" :clearable="false"  :label="$t('Old_code')" v-model="searchText1"  ></BaseInput> 
                        </v-col>


                    </v-row>   
                </v-col>
               
                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row no-gutters>
                    <v-col cols="12" md="12"  class="px-1 py-0">
                      <v-row>
                        <v-spacer></v-spacer>
                        <table width="80%" height= "100%" cellspacing="0" cellspading="0">
                                        <tr>
                                            <td>
                                                <BaseButton btn_type="icon" large icon_type="search" :btn_text="$t('search')" @onclick="onSearch1" v-bind:disabled.sync="isProcessing"/>
                                            </td>
                                            <td >
                                                <BaseButton btn_type="icon" large icon_type="add" :btn_text="$t('add_new')"  @onclick="onselectEmployee" v-bind:disabled.sync="isProcessing"  />
                                            </td>
                                            <td>
                                                <BaseButton btn_type="icon" large icon_type="save" :btn_text="$t('save')"  @onclick="onProcessConfirm('SAVE_DATA',onSave1)" v-bind:disabled.sync="isProcessing" />
                                            </td>
                                            <td>
                                                <BaseButton btn_type="icon" large icon_type="delete" :btn_text="$t('delete')"  @onclick="onProcessConfirm('DELETE_DATA',onDelete1)" v-bind:disabled.sync="isProcessing" /> 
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
                      <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('position')" :lstData="positionList1" v-model="selectedPosition1" > </BaseSelect>          
                    </v-col>
                    
                    <v-col cols="12" md="6"  class="px-1 py-0">
                      <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('job')" :lstData="jobList1" v-model="selectedJob1" > </BaseSelect>          
                    </v-col>

                  </v-row>  
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                        <v-col cols="12" md="6"  class="px-1 py-0">
                            <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('Map YN')" :lstData="mapList" v-model="selectedMap" > </BaseSelect>                      
                        </v-col>

                        <v-col cols="12" md="6"  class="px-1 py-0">
                            <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('duplicate handle')" :lstData="handleList" v-model="selectedHandle" > </BaseSelect> 
                        </v-col>
                    </v-row>   
                </v-col>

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
                      <v-spacer></v-spacer>
                      <v-col cols="12" md="9"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="reportList1" v-model="selectedReport1"  > </BaseSelect>
                      </v-col>
                      <v-col cols="12" md="3"  class="px-1 py-0">                        
                        <BaseButton btn_type="icon" large icon_type="excel" setList:btn_text="$t('print')" @onclick="onReport1"  />
                      </v-col>
                    </v-row>  
                </v-col>
              </v-row>
              <!------------>
              <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                   <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                        <v-col cols="12" md="6"  class="px-1 py-0">
                          <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Handle line')" :lstData="lineList1" v-model="selectedLine1"  
                                 prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                  @click:prepend-inner="openLineList1"> </BaseSelect>      
                        </v-col> 

                        <v-col cols="12" md="6"  class="px-1 py-0">
                          <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('employee_type')" :lstData="employeeTypeList1" v-model="selectedEmployeeType1" > </BaseSelect> 
                        </v-col> 
                    </v-row>   
                  </v-col>
                  
                  <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                        <v-col cols="12" md="6"  class="px-1 py-0">
                            <BaseSelect :outlined="true" null  item-value="CODE" item-text="NAME" :label="$t('nation')"  :lstData="nationList1" v-model="selectedNation1"> </BaseSelect>
                        </v-col>

                        <v-col cols="12" md="6"  class="px-1 py-0">
                            <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList1" v-model="selectedStatus1"> </BaseSelect>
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
                                <BaseDatePicker null v-model="selectedEffectFrom1" outlined  :label="$t('effect_from')"  ></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedEffectTo1" outlined  :label="$t('effect_to')" ></BaseDatePicker>
                        </v-col>
                  </v-row>
                </v-col>
              </v-row> 

              <!-----------------> 

              <BaseGridView :headertype="1" ref='idGrid1' :height="limitHeight" :header="header1" :editable="true" ></BaseGridView>

            </BaseTab>



        <!---------------TAB:   MONTH------------------->
        <!---------------TAB:   MONTH------------------->
        <!---------------TAB:   MONTH------------------->
        <!---------------TAB:   MONTH------------------->

            <BaseTab :name="$t('MON')" :eager="false">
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
                                                    <v-col cols="12" lg="3"  class="px-1 py-0">
                                                        <v-col cols="12" md="12"  class="px-1 py-0">
                                                            <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Location')" :lstData="locList" v-model="selectedLoc"  
                                                            prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                                            @click:prepend-inner="openLocList"> </BaseSelect>                      
                                                        </v-col>
                                                    </v-col>

                                                    <v-col cols="12" lg="3"  class="px-1 py-0">
                                                        <v-col cols="12" md="12" class="px-1 py-0"> 
                                                            <BaseDatePicker default month v-model="selectedMonth" outlined  :label="$t('month')"  class="px-0" :readonly="isInProcessing" :clearable="false"></BaseDatePicker>
                                                        </v-col>
                                                    </v-col>

                                                    <v-col cols="12" lg="3"  class="px-1 py-0">
                                                      <v-row no-gutters>
                                                        <v-col cols="12" md="8"  class="px-1 py-0">
                                                            <!-- <BaseInput :outlined="true" :clearable="false"  :label="$t('emp id')" v-model="selectedEmpID"  ></BaseInput>  -->
                                                            <BaseInput :outlined="true" :clearable="false"  :label="$t('emp id')" v-model="selectedEmpID2"  readonly
                                                                    @click='onselectEmployee2'></BaseInput>                        
                                                        </v-col>

                                                        <v-col cols="12" md="2" class="px-0 py-0" >
                                                                    <BaseButton btn_type="icon" icon_type="clear" :btn_text="$t('clear')"  @onclick="selectedEmpID2 = '';"  :disabled="isInProcessing" />
                                                        </v-col>
                                                      </v-row>
                                                    </v-col>

                                                    <v-col cols="12" lg="2"  class="px-1 py-0">
                                                        <v-col cols="12" md="12"  class="px-1 py-0">
                                                            <v-row>                                                            
                                                            <table width="80%" height= "100%" cellspacing="0" cellspading="0">
                                                                            <tr>
                                                                                <td>
                                                                                    <BaseButton btn_type="icon" large icon_type="process" :btn_text="$t('process')" @onclick="onProcessConfirm('PROCESS',onProcess)" v-bind:disabled.sync="isProcessing"/>
                                                                                </td>
                                                                                <td>
                                                                                    <BaseButton btn_type="icon" large icon_type="delete" :btn_text="$t('delete')"  @onclick="onProcessConfirm('DELETE_DATE',onDelete2)" v-bind:disabled.sync="isProcessing" />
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

                <!-- ///////////////////////////////////////////////////////////////// -->
                <!-- ///////////////////////////////////////////////////////////////// -->
                <!-- ///////////////////////////////////////////////////////////////// -->
                
                <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                     <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="12" class="px-1 py-0"> 
                                <BaseDatePicker default month v-model="selectedMonth2" outlined  :label="$t('month')"  class="px-0" :readonly="isInProcessing" :clearable="false"></BaseDatePicker>
                             </v-col>
                        </v-row>  
                    </v-col>
                    
                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-col cols="12" md="12"  class="px-1 py-0">
                            <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Organizion')" :lstData="orgList2" v-model="selectedOrg2"  
                                        v-on:change="searchWorkGroupByOrg2" prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                        @click:prepend-inner="openOrgList2"> </BaseSelect>                      
                            </v-col>
                        </v-row>  
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                        <v-spacer></v-spacer>
                        <v-col cols="12" md="12"  class="px-1 py-0">
                            <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Work group')"   :lstData="wgList2" v-model="selectedGroup2" ></BaseSelect>
                        </v-col>
                        
                        </v-row>   
                    </v-col>

                    <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                          <v-col cols="12" md="12"  class="px-1 py-0">
                            <v-row>
                              <v-spacer></v-spacer>
                              <BaseButton btn_type="default" medium icon_type="search" :btn_text="$t('search')" @onclick="onSearch2" v-bind:disabled.sync="isProcessing"/>                            
                              <BaseButton btn_type="default" medium icon_type="save" :btn_text="$t('save')"  @onclick="onProcessConfirm('SAVE_DATA',onSave2)" v-bind:disabled.sync="isProcessing" />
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
                      <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('position')" :lstData="positionList2" v-model="selectedPosition2" > </BaseSelect>          
                    </v-col>

                    <v-col cols="12" md="6"  class="px-1 py-0">
                      <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('job')" :lstData="jobList2" v-model="selectedJob2" > </BaseSelect>          
                    </v-col>
                  </v-row>  
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row no-gutters>
                    <v-col cols="12" md="6"  class="px-1 py-0">
                          <BaseSelect :outlined="true" null  item-value="CODE" item-text="NAME" :label="$t('nation')"  :lstData="nationList2" v-model="selectedNation2"> </BaseSelect>
                    </v-col>

                    <v-col cols="12" md="6"  class="px-1 py-0">
                          <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList1" v-model="selectedStatus1"> </BaseSelect>
                    </v-col>
                  </v-row> 
                </v-col>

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
                      <v-spacer></v-spacer>
                        <v-col cols="12" md="10"  class="px-1 py-0">
                          <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="reportList2" v-model="selectedReport2"  > </BaseSelect>
                        </v-col>
                        <v-col cols="12" md="2"  class="px-1 py-0">                        
                          <BaseButton btn_type="icon" icon_type="excel" setList:btn_text="$t('print')" @onclick="onReport2"  />
                        </v-col>
                    </v-row>  
                 </v-col>
                
              </v-row>

              <!------------>
              
              <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                  <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Handle line')" :lstData="lineList2" v-model="selectedLine2"  
                                    prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                      @click:prepend-inner="openLineList2"> </BaseSelect>      
                            </v-col>

                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('employee_type')" :lstData="employeeTypeList2" v-model="selectedEmployeeType2" > </BaseSelect>
                            </v-col>
                        </v-row>  
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-0">
                        <v-row no-gutters>
                            <v-spacer></v-spacer>
                                    <v-col cols="12" md="6" class="px-1 py-0">
                                        <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('Search by')" :lstData="selectList2" v-model="selectedList2" > </BaseSelect>
                                    </v-col>
                                
                                    <v-col cols="12" md="6" class="px-1 py-0" v-if="selectedList2 === 'NAME'"> 
                                        <BaseInput :outlined="true" :clearable="false"  :label="$t('Name')" v-model="searchText2"  ></BaseInput> 
                                    </v-col>

                                    <v-col cols="12" md="6" class="px-1 py-0" v-if="selectedList2 === 'EMP_ID'"> 
                                        <BaseInput :outlined="true" :clearable="false"  :label="$t('Emp_id')" v-model="searchText2"  ></BaseInput> 
                                    </v-col>

                                    <v-col cols="12" md="6" class="px-1 py-0" v-if="selectedList2 === 'CARD_ID'"> 
                                        <BaseInput :outlined="true" :clearable="false"  :label="$t('Card_id')" v-model="searchText2"  ></BaseInput> 
                                    </v-col>

                                    <v-col cols="12" md="6" class="px-1 py-0" v-if="selectedList2 === 'PERSONAL_ID'"> 
                                        <BaseInput :outlined="true" :clearable="false"  :label="$t('Personal_id')" v-model="searchText2"  ></BaseInput> 
                                    </v-col>

                                    <v-col cols="12" md="6" class="px-1 py-0" v-if="selectedList2 === 'OLD_CODE'"> 
                                        <BaseInput :outlined="true" :clearable="false"  :label="$t('Old_code')" v-model="searchText2"  ></BaseInput> 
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
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedEffectFrom2" outlined  :label="$t('effect_from')"  ></BaseDatePicker>
                            </v-col>
                            <v-col cols="12" md="6"  class="px-1 py-0">
                                <BaseDatePicker null v-model="selectedEffectTo2" outlined  :label="$t('effect_to')" ></BaseDatePicker>
                            </v-col>
                        </v-row>   
                    </v-col> 

                <v-col cols="12" lg="3" class="px-0 py-0">
                </v-col>

              </v-row> 

              <!-----------------> 

              <BaseGridView :headertype="1" ref='idGrid2' :height="limitHeight" :header="header1" :editable="true" ></BaseGridView>
              
            </BaseTab>

     </BaseTabs>
    
    <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onAdd" :multiSelectMode="false"></employee-dialog>   
    <employee-dialog ref="employeeDialog2" @closeEmployeeDialog="employeeDialog2 = false" @callBack="onReturnEmp" :multiSelectMode="false"></employee-dialog>   
    
    <OrganizationDialog ref="orgDialog1" :height="400" @callback="callbackOrg1"></OrganizationDialog>
    <OrganizationDialog ref="orgDialog2" :height="400" @callback="callbackOrg2"></OrganizationDialog>

    <OrganizationDialog ref="lineDialog1" :height="400" @callback="callbackLine1"></OrganizationDialog>
    <OrganizationDialog ref="lineDialog2" :height="400" @callback="callbackLine2"></OrganizationDialog>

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
      employeeDialog2:false,
      disabled_panel: false,
    //   actionDialog:false,
      isInProcessing:false,
      isProcessing:false,
      // actionProcess:'',

      selectedEmployeeType1: 'ALL',
      employeeTypeList1: [],
      selectedEmployeeType2: 'ALL',
      employeeTypeList2: [],

      selectedStatus1:'A',
      statusList1:[],
      selectedStatus2:'A',
      statusList2:[],

      selectedNation1:'01',
      nationList1:[],
      selectedNation2:'01',
      nationList2:[],

      selectedJoinFrom1: "",
      selectedJoinTo1: "",
      selectedJoinFrom2: "",
      selectedJoinTo2: "",

      selectedLeftFrom1: "",
      selectedLeftTo1: "",
      selectedLeftFrom2: "",
      selectedLeftTo2: "",
      
      selectedMonth:"",
      selectedMonth2:"",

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

      selectedList1:"NAME",
      selectedList2:"NAME",

      positionList1:[],
      positionList2:[],

      selectedPosition1: 'ALL',
      selectedPosition2: 'ALL',
    
      jobList1: [],
      jobList2: [],

      selectedJob1: 'ALL',
      selectedJob2: 'ALL',

      mapList:[],
      selectedMap: 'ALL',

      handleList:[],
      selectedHandle: 'ALL',

      lineList1:[],
      selectedLine1:'ALL',

      lineList2:[],
      selectedLine2:'ALL',

      locList:[],
      selectedLoc:"",

      lineArray1:[],
      lineArray2:[],

      workingtypeList:[],

      selectedEffectFrom1:"",
      selectedEffectTo1:"",
      selectedEffectFrom2:"",
      selectedEffectTo2:"",

      selectedEmpID2:"",
      
      header1:[],

      dsoCurrent:{
        type: 'grid',
        selpro: 'hr_sel_1011081_line_mapping',
        updpro: 'hr_upd_1011081_line_mapping',
        elname:[
          "_rowstatus", "PK", "THR_EMP_PK",'WORKING_TYPE','HANDLE_LINE','FROM_DT', 'TO_DT', 'NOTE'
        ],
      },

      dsoMon:{
        type: 'grid',
        selpro: 'HR_SEL_1011081_TAB_MON',
        updpro:  'HR_UPD_1011081_TAB_MON',
        elname:[
          "_rowstatus", "PK", "THR_EMP_PK",'WORKING_TYPE','HANDLE_LINE','FROM_DT', 'TO_DT', 'NOTE' , 'WORK_MON'
        ],

      },

      dsoProcess:{
        type: 'process',
        updpro: 'hr_pro_1011081_cre_del_HDLine',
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
        let reportjs = require("./js/1011110.js");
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

      selectList1() {
      return [
        { CODE: "NAME", NAME: this.$t("Name") },
        { CODE: "EMP_ID", NAME: this.$t("Emp ID") },
        { CODE: "CARD_ID", NAME: this.$t("Card ID") },
        { CODE: "PERSONAL_ID", NAME: this.$t("Personal ID") },
        { CODE: "OLD_CODE", NAME: this.$t("Old Code") },

        ];
      },

    selectList2() {
      return [
        { CODE: "NAME", NAME: this.$t("Name") },
        { CODE: "EMP_ID", NAME: this.$t("Emp ID") },
        { CODE: "CARD_ID", NAME: this.$t("Card ID") },
        { CODE: "PERSONAL_ID", NAME: this.$t("Personal ID") },
        { CODE: "OLD_CODE", NAME: this.$t("Old Code") },
      ];
    },
  
    },

////////////////////           MOUNTED      //////////////////////
////////////////////           MOUNTED      //////////////////////

    mounted() {
        // this.createHeader();
    },

///////////////////    WATCH  ///////////////////////
///////////////////    WATCH  ///////////////////////

    watch: {
    //    selectedOrg1: function(value) {
    //     if(value) {
    //       this.prepareCommonData1();
    //        this.onCheckOpenClose();
    //     }
    //   },

      
    },

////////////////////////////           METHODS      /////////////////////////////////
////////////////////////////           METHODS      /////////////////////////////////

    methods: {

      async prepareCommonData(){
            
            this.getOrgList();

            this.selectedCompany = this.user.TCO_COMPANY_PK;
            let parentCodes = ["HR0009", "HR0022", "HR0017","HR0008","HR0010","HR0252"] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany );
            // let listCommonCode = await this._getCommonCode2( parentCodes,  0 );
            this.nationList1 = listCommonCode[0];
            this.nationList1.unshift({ CODE:'ALL', NAME:this.$t("select_all") });

            this.nationList2 = listCommonCode[0];
            this.nationList2.unshift({ CODE:'ALL', NAME:this.$t("select_all") });

            this.statusList1 = listCommonCode[1];
            this.statusList1.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.statusList2 = listCommonCode[1];
            this.statusList2.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.employeeTypeList1 = listCommonCode[2];
            this.employeeTypeList1.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.employeeTypeList2 = listCommonCode[2];
            this.employeeTypeList2.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.positionList1 = listCommonCode[3];
            this.positionList1.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.positionList2 = listCommonCode[3];
            this.positionList2.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.jobList1 = listCommonCode[4];
            this.jobList1.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.jobList2 = listCommonCode[4];
            this.jobList2.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.workingtypeList = listCommonCode[5];

            this.wgList1 = await this._getWorkGroupByOrg(this.selectedOrg1);
            // this.wgList1 = await this._getWorkGroup(this.selectedCompany);
            this.wgList1.push({ PK: "ALL", TEXT: this.$t("select_all") });
            this.selectedGroup1 = this.wgList1.length > 0 ?  this.wgList1[0].PK : this.selectedGroup1;

            this.wgList2 = await this._getWorkGroupByOrg(this.selectedOrg2);
            // this.wgList2 = await this._getWorkGroup(this.selectedCompany);
            this.wgList2.push({ PK: "ALL", TEXT: this.$t("select_all") });
            this.selectedGroup2 = this.wgList2.length > 0 ?  this.wgList2[0].PK : this.selectedGroup2;

            this.lineArray1 = await this._getOrgByUser(this.user.PK);
            this.lineArray2 = this.lineArray1.map (a => {return {CODE: a.PK, NAME: a.TEXT}});

            this.mapList =[{CODE:'Y', NAME:this.$t("Yes")},{CODE:'N', NAME:this.$t("No")},{CODE:'ALL', NAME:this.$t("select_all")}];
            
            this.handleList =[{CODE:'Y', NAME:this.$t("Yes")},{CODE:'N', NAME:this.$t("No")},{CODE:'ALL', NAME:this.$t("select_all")}];

            this.reportList1 = await this._getReportList( "1011110",  "CURRENT", this.selectedCompany );
            this.reportList2 = await this._getReportList( "1011110",  "MONTH", this.selectedCompany );      
            
            // this.reportList1 = await this._getReportList( "1011110",  "CURRENT", 'ALL' );
            // this.reportList2 = await this._getReportList( "1011110",  "MON",'ALL' );    


            this.createHeader1();
      },


    //    async searchWorkGroupByOrg1 () {
    //         this.wgList1= [];
    //         this.wgList1 = await this._getWorkGroupByOrg(this.selectedCompany, this.selectedOrg1);
    //         this.wgList1.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
    //     },

        // async searchWorkGroupByOrg2 () {
        //     this.wgList2= [];
        //     this.wgList2 = await this._getWorkGroupByOrg(this.selectedCompany, this.selectedOrg2);
        //     this.wgList2.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
        // },
      
      async getOrgList() 
      {
        this.orgList1 = await this._getOrgByUser(this.user.PK);
        this.selectedOrg1 = this.orgList1.length > 0 ?  this.orgList1[0].PK : this.selectedOrg1;

        this.orgList2 = await this._getOrgByUser(this.user.PK);
        this.selectedOrg2 = this.orgList2.length > 0 ?  this.orgList2[0].PK : this.selectedOrg2;

        this.lineList1 = await this._getOrgByUser(this.user.PK);
        // this.selectedLine1 = this.lineList1.length > 0 ?  this.lineList1[0].PK : this.selectedLine1;
        this.lineList1.unshift({ PK:'ALL', TEXT:this.$t("select_all") }); 

        this.lineList2 = await this._getOrgByUser(this.user.PK);
        // this.selectedLine2 = this.lineList2.length > 0 ?  this.lineList2[0].PK : this.selectedLine1;
        this.lineList2.unshift({ PK:'ALL', TEXT:this.$t("select_all") }); 

        this.locList = await this._getOrgByUser(this.user.PK);
        this.selectedLoc = this.locList.length > 0 ?  this.locList[0].PK : this.selectedLoc;
  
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
            
            // console.log(this.wgList1.length);
            // console.log(this.wgList1[0].PK);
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

      openLineList1(){
        this.$refs.lineDialog1.dialogIsShow = true;
        },

      openLineList2(){
        this.$refs.lineDialog2.dialogIsShow = true;
        },

      openLocList(){
            this.$refs.locDialog.dialogIsShow = true;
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

      callbackLine1(data) {
          if(data) {
              this.selectedLine1 = data.PK;
          }
        },

      callbackLine2(data) {
          if(data) {
              this.selectedLine2 = data.PK;
          }
        },

      callbackLoc(data) {
          if(data) {
              this.selectedLoc = data.PK;
          }
        },

      createHeader1(){
          
          this.header1 =
              [
                  { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", width: 140 },
                  { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 240 },
                  { title: ("fax"), field: "DIVISION", editable: false, type: "", width: 140 },
                  { title: ("department"), field: "DEPARTMENT", editable: false, type: "", width: 140 },
                  { title: ("section"), field: "SECTION", editable: false, type: "", width: 140 },
                  { title: ("team"), field: "TEAM", editable: false, type: "", width: 140 },
                  { title: ("working_time"), field: "WORKING_TYPE", editable: true, type: "list", width: 140, 
                                            datasource: { KEY: 'CODE', VALUE:'NAME', data: this.workingtypeList} },
                  { title: ("handle_line"), field: "HANDLE_LINE", editable: true, type: "list", width: 140, 
                                            datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lineArray2} },
                  { title: ("effect_from"), field: "FROM_DT", editable: true, type: "date", width: 150 },
                  { title: ("effect_to"), field: "TO_DT", editable: true, type: "date", width: 150 },
                  { title: ("note"), field: "NOTE", editable: true, type: "", width: 200 },
                  { title: ("pos_type"), field: "POS_TYPE", editable: false, type: "", width: 140 },
                  { title: ("job_type"), field: "JOB_TYPE", editable: false, type: "", width: 140 },
                  { title: ("employee_type"), field: "EMP_TYPE", editable: false, type: "", width: 140 },
              ];
      },

      onselectEmployee(){
        this.$refs.employeeDialog.dialogIsShow = true;
      },

      




/////////////////////   TAB: CURRENT     ---   ADD -----SEARCH1 ------ SAVE1 -------  DELETE1   /////////////////////////
/////////////////////   TAB: CURRENT     ---   ADD -----SEARCH1 ------ SAVE1 -------  DELETE1   /////////////////////////
/////////////////////   TAB: CURRENT     ---   ADD -----SEARCH1 ------ SAVE1 -------  DELETE1   /////////////////////////

      onAdd(datas){
        if(datas && !Array.isArray(datas))
        {
          const selectedData = datas;
          
          let newRow = {
            PK: 0,
            THR_EMP_PK: selectedData.PK,
            ORG_NM: selectedData.ORG_NM,
            EMP_ID: selectedData.EMP_ID,
            POS_TYPE: selectedData.POS_TYPE,
            JOB_TYPE: selectedData.JOB_TYPE,
            EMP_TYPE: selectedData.EMP_TYPE,
            DIVISION: selectedData.DIVISION,
            DEPARTMENT: selectedData.DEPARTMENT,
            SECTION: selectedData.SECTION,
            TEAM: selectedData.TEAM,

            // EMP_NAME: selectedData.FULL_NAME,
            FULL_NAME: selectedData.FULL_NAME,
            WORKGROUP_NM: selectedData.GROUP_NM,

            YEAR: this.selectedYear2,
            TCO_COMPANY_PK: this.selectedCompany,
            
            _rowstatus: 'i'
          };

          this.$refs.idGrid1.onAdd(newRow);
          
        }
        else
        {
          // xu ly array
          datas.forEach(x => {
            const selectedData = x;

            let newRow = {
              PK: 0,
              THR_EMP_PK: selectedData.PK,
              ORG_NM: selectedData.ORG_NM,
              EMP_ID: selectedData.EMP_ID,
              POS_TYPE: selectedData.POS_TYPE,
              JOB_TYPE: selectedData.JOB_TYPE,
              EMP_TYPE: selectedData.EMP_TYPE,
              DIVISION: selectedData.DIVISION,
              DEPARTMENT: selectedData.DEPARTMENT,
              SECTION: selectedData.SECTION,
              TEAM: selectedData.TEAM,
              // EMP_NAME: selectedData.FULL_NAME,
              FULL_NAME: selectedData.FULL_NAME,
              WORKGROUP_NM: selectedData.GROUP_NM,
              
              YEAR: this.selectedYear2,
              TCO_COMPANY_PK: this.selectedCompany,
            
              _rowstatus: 'i'
            };

            this.$refs.idGrid1.onAdd(newRow);
            
          });
        }
      },

/////////////////////////////////////////////////////////////////      

       onSearch1() {
        let paramSearch1 = [this.selectedCompany, this.selectedOrg1,this.selectedGroup1, this.selectedList1, this.searchText1,
                            this.selectedPosition1, this.selectedJob1, this.selectedJoinFrom1, this.selectedJoinTo1,'',
                            this.selectedNation1, this.selectedStatus1,this.selectedLeftFrom1, this.selectedLeftTo1,
                            this.selectedEmployeeType1, this.selectedMap, this.selectedHandle, this.selectedEffectFrom1, this.selectedEffectTo1,
                            this.selectedHandle
                            ];
    
        // paramSearch1.map( x => {
        //   x = typeof x === 'string' ? x.replace("'","''") : x;
        // });

        this.dsoCurrent.para = paramSearch1;
        this.$refs.idGrid1.onSearch(this.dsoCurrent);
        this.$refs.idGrid1.resizeColumns();
       },

/////////////////////////////////////////////////////////////////   

      onSave1() {
        let paramSearch1 = [this.selectedCompany, this.selectedOrg1,this.selectedGroup1, this.selectedList1, this.searchText1,
                            this.selectedPosition1, this.selectedJob1, this.selectedJoinFrom1, this.selectedJoinTo1,'',
                            this.selectedNation1, this.selectedStatus1,this.selectedLeftFrom1, this.selectedLeftTo1,
                            this.selectedEmployeeType1, this.selectedMap, this.selectedHandle, this.selectedEffectFrom1, this.selectedEffectTo1,
                            this.selectedHandle
                            ];
        
        this.dsoCurrent.para = paramSearch1;
        this.$refs.idGrid1.onSave(this.dsoCurrent);
        this.$refs.idGrid1.resizeColumns();

      },

/////////////////////////////////////////////////////////////////   

       onDelete1(){
        let paramSearch1 = [this.selectedCompany, this.selectedOrg1,this.selectedGroup1, this.selectedList1, this.searchText1,
                            this.selectedPosition1, this.selectedJob1, this.selectedJoinFrom1, this.selectedJoinTo1,'',
                            this.selectedNation1, this.selectedStatus1,this.selectedLeftFrom1, this.selectedLeftTo1,
                            this.selectedEmployeeType1, this.selectedMap, this.selectedHandle, this.selectedEffectFrom1, this.selectedEffectTo1,
                            this.selectedHandle
                            ];
        
        this.dsoCurrent.para = paramSearch1;
        this.$refs.idGrid1.onDelete(this.dsoCurrent);
        this.$refs.idGrid1.resizeColumns();
  
      },


/////////////////////   TAB: MON    -----PROCESS ------ DELETE2 -------    /////////////////////////
/////////////////////   TAB: MON    -----PROCESS ------ DELETE2 -------    /////////////////////////
/////////////////////   TAB: MON    -----PROCESS ------ DELETE2 -------    /////////////////////////


      async onProcess(){
          this.isProcessing = true;
          let param = [ 'CREATE',this.selectedMonth, this.selectedEmpID2, this.selectedLoc ];
          this.dsoProcess.para = param;
          await this._dsoCall(this.dsoProcess, 'process', true);
          this.isProcessing = false;
      },

      async onDelete2(){
          this.isProcessing = true;
          let param = [ 'DELETE',this.selectedMonth, this.selectedEmpID2, this.selectedLoc ];
          this.dsoProcess.para = param;
          await this._dsoCall(this.dsoProcess, 'process', true);
          this.isProcessing = false;
          
      },

    onselectEmployee2(){
            this.$refs.employeeDialog2.dialogIsShow = true;
      },
    onReturnEmp(data){
        if(!!!data) return;
        
        if( !Array.isArray(data))
        {
          this.selectedEmpID2 = data.EMP_ID ;
        
        } else {
          data = data[0];
          this.selectedEmpID2 = data.EMP_ID 
        }
      },

/////////////////////   TAB: MON    -----SEARCH2 ------ SAVE2 -------    /////////////////////////
/////////////////////   TAB: MON     -----SEARCH2 ------ SAVE2 -------     /////////////////////////
/////////////////////   TAB: MON     -----SEARCH2 ------ SAVE2 -------    /////////////////////////

      onSearch2() {
        let paramSearch2 = [this.selectedCompany,this.selectedMonth2, this.selectedOrg1,this.selectedGroup1, 
                            this.selectedPosition2, this.selectedJoinFrom2, this.selectedJoinTo2,
                            this.selectedStatus2, this.selectedEmployeeType2, this.selectedJob2,
                            this.selectedLeftFrom2, this.selectedLeftTo2,  this.selectedList2, this.selectedSearch2,
                            this.selectedNation2, this.selectedLine2, this.selectedEffectFrom2, this.selectedEffectTo2,
                            ];

        this.dsoMon.para = paramSearch2;
        this.$refs.idGrid2.onSearch(this.dsoMon);
        this.$refs.idGrid2.resizeColumns();

       },

/////////////////////////////////////////////////////////////////  

       async onSave2() {
        let paramSearch2 = [this.selectedCompany,this.selectedMonth2, this.selectedOrg1,this.selectedGroup1, 
                            this.selectedPosition2, this.selectedJoinFrom2, this.selectedJoinTo2,
                            this.selectedStatus2, this.selectedEmployeeType2, this.selectedJob2,
                            this.selectedLeftFrom2, this.selectedLeftTo2,  this.selectedList2, this.selectedSearch2,
                            this.selectedNation2, this.selectedLine2, this.selectedEffectFrom2, this.selectedEffectTo2,
                            ];

        this.dsoMon.para = paramSearch2;
        this.$refs.idGrid2.onSave(this.dsoMon);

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
        let effect_from = this.selectedEffectFrom1.replace(/[^0-9]/g, "");
        let effect_to = this.selectedEffectTo1.replace(/[^0-9]/g, "");

         let paramSearch1 = [this.selectedCompany, '', this.selectedOrg1, this.selectedEmployeeType1, 
                            this.selectedGroup1, this.selectedList1, this.searchText1,
                            this.selectedPosition1, this.selectedJob1, join_from , join_to ,
                            this.selectedNation1, this.selectedStatus1, left_from , left_to,
                            this.selectedHandle, effect_from, effect_to,
                            ];

        await this.print(this, reportInfo, paramSearch1 );
 
      },

///////////////////////////////////////////////////

      async onReport2(){
        let report_no = this.selectedReport2;
        let reportInfo = this.reportList2.find(x => x.CODE === report_no);
        let join_from = this.selectedJoinFrom2.replace(/[^0-9]/g, "");
        let join_to = this.selectedJoinTo2.replace(/[^0-9]/g, "");
        let left_from = this.selectedLeftFrom2.replace(/[^0-9]/g, "");
        let left_to = this.selectedLeftTo2.replace(/[^0-9]/g, "");
        let effect_from = this.selectedEffectFrom2.replace(/[^0-9]/g, "");
        let effect_to = this.selectedEffectTo2.replace(/[^0-9]/g, "");

         let paramSearch2 = [this.selectedCompany,this.selectedMonth2, this.selectedOrg1,this.selectedEmployeeType2,
                              this.selectedGroup1, this.selectedList2, this.selectedSearch2,
                              this.selectedPosition2, this.selectedJob2, join_from, join_to,
                              this.selectedNation2, this.selectedStatus2,  left_from, left_to,  
                              this.selectedLine2, effect_from, effect_to,
                            ];


        await this.print(this, reportInfo, paramSearch2 );
      },

////////////////////////////////////////////////////////////////////////

        
    }
  }
</script>




