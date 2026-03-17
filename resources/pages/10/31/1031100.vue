

<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize" >
       <!-- /**
      * For the brave souls who get this far: You are the chosen ones,
      * the valiant knights of programming who toil away, without rest,
      * fixing our most awful code. To you, true saviors, kings of men,
      * I say this: never gonna give you up, never gonna let you down,
      * never gonna run around and desert you. Never gonna make you cry,
      * never gonna say goodbye. Never gonna tell a lie and hurt you.
      */ -->
        <v-row no-gutters class="px-2 py-1" align="center">
          <v-col >
            <v-row no-gutters  >
                <v-col cols='12' lg='1' >
                      <v-row no-gutters>
                        <BaseButton btn_type="default" medium icon_type="hide_search_panel" :btn_text="$t('hide_process')"  v-if="search_yn" mdi-icon="mdi-arrow-collapse-up" @onclick="openProcess" />
                        <BaseButton btn_type="default" medium icon_type="show_search_panel" :btn_text="$t('show_process')"   v-else mdi-icon="mdi-arrow-collapse-down" @onclick="openProcess" />
                      </v-row>
                </v-col>
              <v-col cols="12" lg="3" v-show='search_yn' class="px-4">
                <span style="color:#038cfc ;font-weight:bold; font-size:large">PROCESS PIT FINALIZE</span>
              </v-col>
            </v-row>    
          </v-col>
        </v-row>

        <v-row no-gutters class="px-2 py-1" justify="start" align="center" v-show='search_yn'>
          <v-col cols="12" lg="2" class="px-1">
            <BaseDatePicker year default outlined :label="$t('year')" v-model="selectedYear" :clearable="false">  </BaseDatePicker>
          </v-col>
          <v-col cols="12" lg="2" class="px-1">
            <table width="100%" height="100%" cellspacing="0" cellspading="0">
              <tr>
                <td>
                  <BaseInput :outlined="true" :clearable="false" :label="$t('emp_id')" v-model="selectedEmp"
                    @click="selectEmployee" readonly></BaseInput>
                </td>
                <td width="25px">
                  <BaseButton btn_type="icon" icon_type="reset" :btn_text="$t('reset')"
                    @onclick="selectedEmp = ''; selectedEmpPK=null;" />
                </td>
              </tr>
            </table>
          </v-col>

          <v-col cols="12" lg="6" class="px-1">
            <v-row no-gutters>
              <BaseButton btn_type="default" medium icon_type="get" :btn_text="$t('get_data')"
                @onclick="onProcessConfirm('GET_DATA',onGetData)"
                :disabled="this.closeInfo.CLOSE_YN=='Y'  || isProcessing" />
              <BaseButton btn_type="default" medium icon_type="process" :btn_text="$t('process')"
                @onclick="onProcessConfirm('PROCESS_DATA',onProcess)"
                :disabled="this.closeInfo.CLOSE_YN=='Y' || this.closeInfo.CLOSE_YN == null || isProcessing" />
              <BaseButton btn_type="default" medium icon_type="delete" :btn_text="$t('delete')"
                @onclick="onProcessConfirm('DELETE_DATA',onDelete)"
                :disabled="this.closeInfo.CLOSE_YN=='Y' || this.closeInfo.CLOSE_YN == null || isProcessing" />
              <v-spacer></v-spacer>
              <span style="font-weight: bold; color:Tomato ">
                {{this.closeInfo.CLOSE_YN  == 'Y' ? `${$t('process_closed')}: ${$t(this.closeInfo.CLOSE_DT)}`    :  (this.closeInfo.CLOSE_YN  == 'N' ? $t('process_open') : $t('not_exists' ) )  }}
              </span>
              <v-spacer></v-spacer>
            </v-row>
          </v-col>

          <v-col cols="12" lg="2" class="px-1">
            <v-row no-gutters>
              <v-spacer></v-spacer>
              <BaseButton btn_type="default" medium icon_type="open" :btn_text="$t('open')" @onclick="selectedCloseYN = 'N'; onProcessConfirm('OPEN' ,onOpenClose) "
                :disabled="this.closeInfo.CLOSE_YN=='N' || this.closeInfo.CLOSE_YN == null || isProcessing" />
              <BaseButton btn_type="default" medium icon_type="close" :btn_text="$t('close')" @onclick="selectedCloseYN = 'Y'; onProcessConfirm('CLOSE' ,onOpenClose)"
                :disabled="this.closeInfo.CLOSE_YN=='Y' || this.closeInfo.CLOSE_YN == null || isProcessing" />
            </v-row>
          </v-col>

        </v-row>

         <BaseTabs>
        <!---------------TAB:   PIT FINALIZE------------------->
            <BaseTab :name="$t('PIT FINALIZE')" :eager="false">
              <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row no-gutters>
                    <v-col cols="12" md="12"  class="px-1 py-0">
                      <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Department')" :lstData="orgList1" v-model="selectedOrg1"  
                                  v-on:change="searchWorkGroupByOrg1" prepend-inner-icon="mdi-microsoft-xbox-controller-menu" 
                                  @click:prepend-inner="openOrgList"> </BaseSelect>                      
                    </v-col>
                  </v-row>  
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Group')"   :lstData="wgList1" v-model="selectedGroup1" ></BaseSelect>
                      </v-col>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseSelect :outlined="true" null  item-value="CODE" item-text="NAME" :label="$t('nation')"  :lstData="nationList1" v-model="selectedNation1"> </BaseSelect>
                      </v-col>
                    </v-row>   
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('employee_type')" :lstData="employeeTypeList1" v-model="selectedEmployeeType1" > </BaseSelect>
                      </v-col>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList1" v-model="selectedStatus1"> </BaseSelect>
                      </v-col>
                    </v-row>   
                </v-col>
               
                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row no-gutters>
                    <v-col cols="12" md="12"  class="px-1 py-0">
                      <v-row>
                        <v-spacer></v-spacer>
                        <BaseButton btn_type="default" medium icon_type="search" :btn_text="$t('search')" @onclick="onSearch1" v-bind:disabled.sync="isProcessing"/>
                        <BaseButton btn_type="default" medium icon_type="save" :btn_text="$t('save')"  @onclick="onProcessConfirm('SAVE_DATA',onSave1)" :disabled="selectedCloseYNPIT=='Y'|| isProcessing"/>
                        <BaseButton btn_type="default" medium icon_type="delete" :btn_text="$t('delete')"  @onclick="onProcessConfirm('DELETE_DATA',onDelete1)" :disabled="selectedCloseYNPIT=='Y' || isProcessing" />
                      </v-row>
                    </v-col>
                  </v-row>  
                </v-col>
              </v-row>

              <!------------>
              <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row no-gutters>
                    <v-col cols="12" md="12"  class="px-1 py-0">
                      <BaseInput :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText1" @keyPressEnter="onSearch1"></BaseInput>                        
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
                      <v-col cols="12" md="11"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="reportList1" v-model="selectedReport1"  > </BaseSelect>
                      </v-col>
                      <v-col cols="12" :lg="isProcessing ? 1 : 0"  v-if="isProcessing" class="px-1"> 
                        <v-progress-circular  color="blue darken-1"  indeterminate  ></v-progress-circular>
                      </v-col>
                      <v-col cols="12" lg="1" v-show="!isProcessing">
                        <BaseButton btn_type="icon" icon_type="excel" setList:btn_text="$t('print')" @onclick="onReport1"  />
                      </v-col>
                    </v-row>  
                </v-col>
              </v-row>
              <!------------>
              <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                  <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseDatePicker year default v-model="selectedYear1" outlined  :label="$t('year')"  :clearable="false"></BaseDatePicker>
                      </v-col>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseInput :outlined="true" :clearable="false"  :label="$t('INVOICE_NO')" v-model="selectedInvoiceNo"  ></BaseInput>                        
                      </v-col>
                    </v-row>  
                  </v-col>

                  <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                        <v-col cols="12" md="6"  class="px-1 py-0">
                            <BaseDatePicker null v-model="selectedInvoiceFrom" outlined  :label="$t('Invoice_from')"  ></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" md="6"  class="px-1 py-0">
                            <BaseDatePicker null v-model="selectedInvoiceTo" outlined  :label="$t('Invoice_to')"  ></BaseDatePicker>
                        </v-col>
                    </v-row>   
                  </v-col>

                  <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                        <v-col cols="12" md="6"  class="px-1 py-0">
                            <BaseSelect :outlined="true" null   item-value="CODE" item-text="NAME" :label="$t('POA_YN')"   :lstData="poaList" v-model="selectedPoa" ></BaseSelect>
                        </v-col>
                        <v-col cols="12" md="6"  class="px-1 py-0">
                            <BaseSelect :outlined="true" null   item-value="CODE" item-text="NAME" :label="$t('BYHAND_YN')"   :lstData="byhandList1" v-model="selectedByhand1" ></BaseSelect>
                        </v-col>
                    </v-row>   
                  </v-col>
 
                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row no-gutters align="center">
                    <v-col cols="12" md="8"  class="px-1 py-0">
                      <hr-import :label="$t('import_adjust')" 
                                  :tempfile="'report/10/31/standard/tmp_1031100_hansoll_taxable_income_adjust.xlsx'"
                                  :proc="'HR_UPD_1031100_ADJUST_SALARY'"
                                  :start_row="3"
                                  :add_param="imp_add_param"
                                  :validate="imp_validate"
                                  :disabled="selectedCloseYNPIT=='Y'"
                      ></hr-import>
                    </v-col>
                    <v-col cols="12" md="4"  class="px-1 py-0">
                      <v-row no-gutters>
                        <v-spacer></v-spacer>
                        <BaseButton btn_type="default" medium mdi-icon="mdi-file-sign" :btn_text="$t('send_cert')" @onclick="onGetCertificate" v-bind:disabled.sync="isProcessing"  />
                      </v-row>
                    </v-col>
                  </v-row>
                </v-col>
              </v-row> 
              <!-----------------> 

              <BaseGridView :headertype="1" ref='idGridPF' :height="limitHeight" :header="headerPF" 
                          :editable="true" ></BaseGridView>
              

            </BaseTab>
        
        <!---------------TAB:   FAMILY DEDUCTION------------------->
            <BaseTab :name="$t('FAMILY DEDUCTION')" :eager="false">
              <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row no-gutters>
                    <v-col cols="12" md="12"  class="px-1 py-0">
                      <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Department')" :lstData="orgList2" v-model="selectedOrg2" v-on:change="searchWorkGroupByOrg2" prepend-inner-icon="mdi-microsoft-xbox-controller-menu"> </BaseSelect>                      
                    </v-col>
                  </v-row>  
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseSelect :outlined="true" null   item-value="PK" item-text="TEXT" :label="$t('Group')"   :lstData="wgList2" v-model="selectedGroup2" ></BaseSelect>
                      </v-col>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseSelect :outlined="true" null  item-value="CODE" item-text="NAME" :label="$t('nation')"  prepend-inner-icon="mdi-pencil-circle-outline"  :lstData="nationList2" v-model="selectedNation2"> </BaseSelect>
                      </v-col>
                    </v-row>   
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('employee type')" :lstData="employeeTypeList2" v-model="selectedEmployeeType2" > </BaseSelect>
                      </v-col>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList2" v-model="selectedStatus2" > </BaseSelect>
                      </v-col>
                    </v-row>   
                </v-col>
               
                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row no-gutters>
                    <v-col cols="12" md="12"  class="px-1 py-0">
                      <v-row>
                        <v-spacer></v-spacer>
                        <BaseButton btn_type="default" medium icon_type="search" :btn_text="$t('search')" @onclick="onSearch2" v-bind:disabled.sync="isProcessing"  />
                        <BaseButton btn_type="default" medium icon_type="add" :btn_text="$t('add_new')"  @onclick="onselectEmployee" :disabled="selectedCloseYNFAM=='Y'  || isProcessing"  />
                        <BaseButton btn_type="default" medium icon_type="save" :btn_text="$t('save')"  @onclick="onProcessConfirm('SAVE_DATA',onSave2)" :disabled="selectedCloseYNFAM=='Y'  || isProcessing" />
                        <BaseButton btn_type="default" medium icon_type="delete" :btn_text="$t('delete')"  @onclick="onProcessConfirm('DELETE_DATA',onDelete2)" :disabled="selectedCloseYNFAM=='Y'  || isProcessing" />
                      </v-row>
                    </v-col>
                  </v-row>  
                </v-col>
              </v-row>

              <!------------>
              <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row no-gutters>
                    <v-col cols="12" md="12"  class="px-1 py-0">
                      <BaseInput :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText2" @keyPressEnter="onSearch2" ></BaseInput>                        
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
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseDatePicker null v-model="selectedLeftFrom2" outlined  :label="$t('left_from')"  ></BaseDatePicker>
                      </v-col>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseDatePicker null v-model="selectedLeftTo2" outlined  :label="$t('left_to')" ></BaseDatePicker>
                      </v-col>
                    </v-row>  
                </v-col>
                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row>
                    <v-spacer></v-spacer>
                    <BaseButton btn_type="default" medium icon_type="duplicate" :btn_text="$t('show_duplicate')" @onclick="onShowDuplicate2" mdi-icon="mdi-content-duplicate" v-bind:disabled.sync="isProcessing" v-show="(duplicateFamily && duplicateFamily.length > 0)" />
                  </v-row>
                </v-col>
              </v-row>
              <!------------>
              <v-row no-gutters class="px-2 py-1" justify="center" align="center">
                  <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseDatePicker year default v-model="selectedYear2" outlined  :label="$t('year')"  :clearable="false"></BaseDatePicker>
                      </v-col>
                      <v-col cols="12" md="6"  class="px-1 py-0">
                        <BaseSelect :outlined="true" null  item-value="CODE" item-text="NAME" :label="$t('relation')"  :lstData="relationList" v-model="selectedRelation"> </BaseSelect>
                      </v-col>
                    </v-row>  
                  </v-col>

                  <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                        <v-col cols="12" md="12"  class="px-1 py-0">
                          <BaseInput :outlined="true" :clearable="false"  :label="$t('relation_nm')" v-model="selectedRelationName" ></BaseInput>                        
                        </v-col>
                        
                    </v-row>   
                  </v-col>

                  <v-col cols="12" lg="3" class="px-0 py-0">
                    <v-row no-gutters>
                        <v-col cols="12" md="12"  class="px-1 py-0">
                            <BaseSelect :outlined="true" null   item-value="CODE" item-text="NAME" :label="$t('BYHAND_YN')"   :lstData="byhandList2" v-model="selectedByhand2" ></BaseSelect>
                        </v-col>
                    </v-row>   
                  </v-col>
 
                <v-col cols="12" lg="3" class="px-0 py-0">
                  <v-row no-gutters>
                    <v-col cols="12" md="12"  class="px-1 py-0">
                      <hr-import :label="$t('import_update_from_to_month')" 
                                  :tempfile="'report/10/31/standard/tmp_1030030_import_family_from_to_month.xlsx'"
                                  :proc="'HR_IMP_1031100_FAMILY_MONTH'"
                                  :start_row="3"
                                  :add_param="imp_add_param2"
                                  :validate="imp_validate2"
                                  :disabled="selectedCloseYNFAM=='Y'"
                      ></hr-import>
                    </v-col>
                  </v-row>
                </v-col>
              </v-row> 
              <!-----------------> 

              <BaseGridView :headertype="1" ref='idGridFD' :height="limitHeight" :header="headerFD" :editable="true" ></BaseGridView>
              

            </BaseTab>

     </BaseTabs>
    
    <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onAdd" :multiSelectMode="false"></employee-dialog>   
    <employee-dialog ref="employeeDialog2" @closeEmployeeDialog="employeeDialog2 = false" @callBack="onReturnEmp" :multiSelectMode="false"></employee-dialog>   
    <OrganizationDialog ref="orgDialog" :height="400" @callback="callbackOrg"></OrganizationDialog>


    <v-dialog id="period" max-width="400" v-model="dialogIsShow">
			<v-card>
				<v-card-title class="headline primary-gradient white--text py-2">
					<span>{{ $t("period") }}</span>
					<v-spacer></v-spacer>
					<v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
				</v-card-title>
				<v-card-text>
					<v-row>
						<v-col cols="12" lg="6" class="px-1 py-1">
							<BaseDatePicker default month v-model="selectedFromMonthRpt" outlined  :label="$t('from_month')"  class="px-0" :clearable="false"></BaseDatePicker>
						</v-col>
						<v-col cols="12" lg="6" class="px-1 py-1">
							<BaseDatePicker default month v-model="selectedToMonthRpt" outlined  :label="$t('to_month')"  class="px-0" :clearable="false"></BaseDatePicker>
						</v-col>
					</v-row>
					<v-row>
						<v-spacer></v-spacer>
						<BaseButton btn_type="default" icon_type="confirm" :btn_text="$t('confirm')" @onclick="confirmDialog = true ;dialogIsShow = false;"  v-bind:disabled.sync="isProcessing" />
					</v-row>
				</v-card-text>
			</v-card>
		</v-dialog>

    </v-container>  
</template> 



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

    components: {
        'hr-import' :HRImport , 
        'employee-dialog' :EmployeeDialog ,
        'action-confirm' : ActionConfirm,
        OrganizationDialog
        },

    data: () => ({
      dialogIsShow:false,
      confirmDialog:false,
      employeeDialog:false,
      employeeDialog2:false,
      disabled_panel: false,
      actionDialog:false,
      isInProcessing:false,
      isProcessing:false,
      actionProcess:'',
      search_yn:false,

      selectedFromMonthRpt:null,
      selectedToMonthRpt:null,

      closeInfo:{},

      // selectedDataGrid:[],
      // p_thr_emp_pk:[],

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
      

      selectedYear: "",
      selectedYear1: "",
      selectedYear2: null,

      selectedByhand1:'ALL',
      byhandList1:[],
      selectedByhand2:'ALL',
      byhandList2:[],

      selectedPoa:'ALL',
      poaList:[],

      selectedOrg1: "",
      orgList1: [],
      selectedOrg2: "",
      orgList2: [],

      selectedGroup1:'ALL',
      wgList1:[],
      selectedGroup2:'ALL',
      wgList2:[],

      selectedInvoiceNo:"",
      selectedInvoiceFrom: "",
      selectedInvoiceTo: "",
      
      selectedCompany:"",
      companyList: [],
      selectedRelation:'ALL',
      selectedRelationName:"",
      relationList:[],
      relationListGrid:[],
      selectedEmp:'',
      selectedEmpPK:null,

      searchText1:"",
      searchText2:"",

      reportList1:[],
      selectedReport1:"",
      reportList2:[],
      selectedReport2:"",

      selectedCloseYN:null,
      selectedCloseYNPIT:null,
      selectedCloseYNFAM:null,
      
      headerPF:[],
      headerFD:[],

      imp_validate: "",   //report
      imp_add_param: [],  //report

      imp_validate2: "",
      imp_add_param2: [],

      duplicateFamily:[],
      lstInvoiceStatus:[],
      

      // dso: {
      //   type: 'grid',
      //   selpro: 'hr_sel_1031110_family_deduct',
      //   updpro: 'hr_upd_1031110_family_deduct',
      //   elname:[
      //     "_rowstatus", 'PK','THR_EMP_PK','THR_FAMILY_PK', 'FULL_NAME','RELATION','BIRTH_DT','TAX_NO_RELATIVE',
      //     'BIRTH_CER_BOOK','BIRTH_CER_NO','DEPEND_YN','FROM_MONTH','TO_MONTH','TOTAL_MONTH','REMARK','BYHAND_YN',"YEAR"
      //   ],
        
      // },

      dsoPitFinalize: {
        type: 'grid',
        selpro: 'hr_sel_1031100_pit_finalize',
        updpro: 'hr_upd_1031100_pit_finalize',

        elname:[
          "_rowstatus", "TCO_COMPANY_PK","PK", "THR_EMP_PK",'INCOME_AMT_2','INSURANCE_AMT','INCOME_TAX',
          'ADJ_INCOME_AMT_2','ADJ_INSURANCE_AMT','ADJ_INCOME_TAX', 'POA_YN', 'BYHAND_YN', 'REMARK',"YEAR"
        ],
      },

      dsoFamilyDeduction:{
        type: 'grid',
        selpro: 'hr_sel_1031100_family_deduct',
        updpro: 'hr_upd_1031100_family_deduct',
        elname:[
          "_rowstatus", "TCO_COMPANY_PK","PK", "THR_EMP_PK",'RELATIVE_NM','RELATION','BIRTH_DT','TAX_NO_RELATIVE','PER_ID',
          'BIRTH_CER_NO','DEPEND_YN','FROM_MONTH','TO_MONTH','REMARK','BYHAND_YN',"YEAR"
        ],
        requirecol:[
            'RELATIVE_NM', 'RELATION', 'FROM_MONTH','TO_MONTH'
          ]

      },

      dsoGetData: {
        type: 'process',
        updpro: 'hr_pro_1031100_get_pit_final',
      },

      dsoProcess: {
        type: 'process',
        updpro: 'hr_pro_1031100_proc_pit_final',
      },

      dsoDelete: {
        type: 'process',
        updpro: 'hr_pro_1031100_del_pit_final',
      },

      dsoCheckOpenClose:{
            type: 'process',
            updpro: 'hr_pro_1031100_check_closeyn',
      },

      dsoOpenClose:{
        type: 'process',
        updpro: 'hr_pro_1031100_OPEN_CLOSE',
      },

      dsoReport02:{
        type: 'select',
        selpro: 'hr_rpt_1031100_pit_cert',
        
      },

       dsoReport06:{
        type: 'select',
        selpro: 'HR_1031100_SAL_PIT_MASTER',
      },

      dsoGetCertificate: {
        type: 'grid',
        selpro: 'hr_sel_1031100_pit_finalize',
        updpro: 'hr_get_1031100_pit_certificate',

        elname:[
          "PK"
        ],
      },
      
    }),

     async created() {
          this.selectedCompany = this.user.TCO_COMPANY_PK;
          await this.getOrgList() ;
          let reportjs = require("./js/1031100.js");
          if(!!reportjs) {
                Object.assign(this, reportjs.default);
          }
 
          // this.prepareCommonData();
    },

    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },

      limitHeight() { return this.windowHeight - 400 }
    },


    mounted() {
        // this.createHeader();
    },

    watch: {
      selectedOrg1: function(value) {
        if(value) {
          this.prepareCommonData1();
          this.onCheckOpenClosePIT();
        }
      },
      
      selectedOrg2: function(value) {
        if(value) {
          this.prepareCommonData2();
          this.onCheckOpenCloseFAM();
        }
      },

      selectedYear: function(value) {
        if(value) {
          this.onCheckOpenClose();
        }
      },

      selectedYear1: function(value) {
        if(value) {
          this.onCheckOpenClosePIT();
        }
      },

      selectedYear2: function(value) {
        if(value) {
          this.imp_add_param2 = [value];
          this.onCheckOpenCloseFAM();
        }
      },
      
    },

    methods: {

      async prepareCommonData1(){
            
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            let parentCodes = ["HR0009", "HR0022", "HR0017","HR0024", "HR0313"] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany );
            this.nationList1 = listCommonCode[0];
            this.nationList1.unshift({ CODE:'ALL', NAME:this.$t("select_all") });

            this.statusList1 = listCommonCode[1];
            this.statusList1.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  

            this.employeeTypeList1 = listCommonCode[2];
            this.employeeTypeList1.unshift({ CODE:'ALL', NAME:this.$t("select_all") });    

            this.wgList1 = await this._getWorkGroupByOrg(this.selectedCompany, this.selectedOrg1);
            this.wgList1.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
            
            this.poaList =[{CODE:'Y', NAME:this.$t("Yes")},{CODE:'N', NAME:this.$t("No")},{CODE:'ALL', NAME:this.$t("select_all")}];
            
            this.byhandList1 =[{CODE:'Y', NAME:this.$t("Yes")},{CODE:'N', NAME:this.$t("No")},{CODE:'ALL', NAME:this.$t("select_all")}];

            this.lstInvoiceStatus = listCommonCode[4];
            
            this.createHeaderPF();
      },

      async prepareCommonData2(){
            
            this.selectedCompany = this.user.TCO_COMPANY_PK;
            let parentCodes = ["HR0009", "HR0022", "HR0017","HR0024"] ;

            let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany );
            this.nationList2 = listCommonCode[0];
            this.nationList2.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
            
            this.statusList2 = listCommonCode[1];
            this.statusList2.unshift({ CODE:'ALL', NAME:this.$t("select_all") });  
            
            this.employeeTypeList2 = listCommonCode[2];
            this.employeeTypeList2.unshift({ CODE:'ALL', NAME:this.$t("select_all") });    

            this.relationList = listCommonCode[3];
            this.relationList.unshift({ CODE:'ALL', NAME:this.$t("select_all") }); 
            this.relationListGrid = listCommonCode[3];
            
            this.wgList2 = await this._getWorkGroupByOrg(this.selectedCompany, this.selectedOrg2);
            this.wgList2.unshift({ PK: "ALL", TEXT: this.$t("select_all") });

            this.byhandList2 =[{CODE:'Y', NAME:this.$t("Yes")},{CODE:'N', NAME:this.$t("No")},{CODE:'ALL', NAME:this.$t("select_all")}];
            
            this.createHeaderFD();
      },

      async onGetData(){
          this.isProcessing = true;
          let param = [ this.selectedCompany,this.selectedYear, this.selectedEmp];
          this.dsoGetData.para = param;
          await this._dsoCall(this.dsoGetData, 'process', true);
          this.isProcessing = false;
           
      },

       openProcess(){
        this.search_yn = !this.search_yn;
      },

      async onProcess(){
          this.isProcessing = true;
          let param = [ this.selectedCompany,this.selectedYear, this.selectedEmp];
          this.dsoProcess.para = param;
          await this._dsoCall(this.dsoProcess, 'process', true);
          this.isProcessing = false;
      },

      async onDelete(){
          this.isProcessing = true;
          let param = [ this.selectedCompany,this.selectedYear, this.selectedEmp];
          this.dsoDelete.para = param;
          await this._dsoCall(this.dsoDelete, 'process', true);
          this.isProcessing = false;
      },


       async onCheckOpenClose(){
            this.dsoCheckOpenClose.para = [this.selectedCompany, this.selectedYear];
            const result = await this._dsoCall(this.dsoCheckOpenClose, 'process', false)
            if(result) {
                this.closeInfo= result[0];
                console.log(this.closeInfo);

                //this.selectedCloseYN = rtn.CLOSE_YN;
            } 
        },

        async onCheckOpenClosePIT(){
            this.dsoCheckOpenClose.para = [this.selectedCompany, this.selectedYear1];
            const result = await this._dsoCall(this.dsoCheckOpenClose, 'process', false)
            if(result) {
                const rtn = result[0];
                this.selectedCloseYNPIT = rtn.CLOSE_YN;
            } 
        },

        async onCheckOpenCloseFAM(){
            this.dsoCheckOpenClose.para = [this.selectedCompany, this.selectedYear2];
            const result = await this._dsoCall(this.dsoCheckOpenClose, 'process', false)
            if(result) {
                const rtn = result[0];
                this.selectedCloseYNFAM = rtn.CLOSE_YN;
            } 
        },


      async onOpenClose(){
          
          let p_action = this.selectedCloseYN ==='Y' ? 'CLOSE' : 'OPEN';
          let param = [this.selectedCompany,this.selectedYear, p_action];
          this.dsoOpenClose.para = param;
          await this._dsoCall(this.dsoOpenClose, 'process', true);
          await this.onCheckOpenClose();

      },


       async searchWorkGroupByOrg1 () {
            this.wgList1= [];
            this.wgList1 = await this._getWorkGroupByOrg(this.selectedCompany, this.selectedOrg1);
            this.wgList1.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
        },

        async searchWorkGroupByOrg2 () {
            this.wgList2= [];
            this.wgList2 = await this._getWorkGroupByOrg(this.selectedCompany, this.selectedOrg2);
            this.wgList2.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
        },
      
      
      async _getWorkGroupByOrg(p_tco_company_pk = 0,p_tco_org_pk) {
            this._setSecondDBStstus();
            let res = await this.$axios.$post("dso/callproc", {
                proc: "SEL_LIST_WG_BY_ORG",
                para: [p_tco_company_pk, p_tco_org_pk],
                _db2: this.SECOND_DB_YN
            });
            return res.data ? res.data : [];
        },

      

       createHeaderPF(){
          this.headerPF=[
          { title: ("department"),  field: "ORG_NM",  type: "", width: 140, fixed: true, editable: false, cellClassName: this.cellClassName},
          { title: ("group"),  field: "WORKGROUP_NM",  type: "", width: 140, fixed: true, editable: false, cellClassName: this.cellClassName},          
          { title: ("emp_id"),  field: "EMP_ID",  type: "",width: 140, fixed: true, fixed: true, editable: false, cellClassName: this.cellClassName},
          { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 240,fixed: true, width: 200, editable: false, cellClassName: this.cellClassName},
          { title: ("join_dt"), field: "JOIN_DT", editable: false, type: "date", width: 100 , cellClassName: this.cellClassName},
          { title: ("left_dt"), field: "LEFT_DT", editable: false, type: "date", width: 100 , cellClassName: this.cellClassName},
          { title: ("year"), field: "YEAR", editable: false, type: "", width: 100 , cellClassName: this.cellClassName},
          { title: ("pit_type"), field: "PIT_TYPE", editable: false, type: "", width: 100 , cellClassName: this.cellClassName},
          { title: ("pit_no"), field: "PIT_TAX_NO", editable: false, type: "", width: 100 , cellClassName: this.cellClassName},
          { title: ("identity_card_no"), field: "PERSON_ID", editable: false, type: "", width: 150 , cellClassName: this.cellClassName},
          { title: ("old_id"), field: "OLD_EMP_ID", editable: false, type: "", width: 140 , cellClassName: this.cellClassName},
          { title: ("book_serial_no"), field: "BOOK_SERIAL_NO", editable: true, type: "number", width: 140 , cellClassName: this.cellClassName},
          { title: ("invoice_no"), field: "INVOICE_NO", editable: true, type: "number", width: 100 , cellClassName: this.cellClassName},
          { title: ("invoice_dt"), field: "INVOICE_DT", editable: true, type: "date", width: 100 , cellClassName: this.cellClassName},
          { title: ("from_month"),  field: "FROM_MONTH",  type: "month" , editable: false, width: 100, cellClassName: this.cellClassName},
          { title: ("to_month"),  field: "TO_MONTH",  type: "month" , editable: false, width: 100, cellClassName: this.cellClassName},     
          { title: ("month_of_payment"),  field: "MONTH_STRING",  type: "number", editable: false, width: 150, cellClassName: this.cellClassName},
          { title: ("taxable_income"),  field: "TOTAL_INCOME_AMT_2",  type: "number", editable: false, width: 150, cellClassName: this.cellClassName},
          { title: ("insurance_amt"),  field: "INSURANCE_AMT",  type: "number", editable: false, width: 150, cellClassName: this.cellClassName},
          { title: ("deduction"),  field: "DEDUCT_PIT",  type: "number", editable: false, width: 150, cellClassName: this.cellClassName},
          { title: ("pit_deducted"),  field: "INCOME_TAX",  type: "number", editable: false, width: 150, cellClassName: this.cellClassName},
          { title: ("adj_taxable_income"), field: "ADJ_INCOME_AMT_2", editable: true, type: "number", width: 150 , cellClassName: this.cellClassName},
          { title: ("adj_insurance_amt"), field: "ADJ_INSURANCE_AMT", editable: true, type: "number", width: 150 , cellClassName: this.cellClassName},
          { title: ("adj_tax"), field: "ADJ_INCOME_TAX", editable: true, type: "number", width: 150 , cellClassName: this.cellClassName},
          { title: ("final_taxable_income"),  field: "FINAL_INCOME_AMT_2",  type: "number", editable: false, width: 150, cellClassName: this.cellClassName},
          { title: ("final_insurance_amt"),  field: "FINAL_INSURANCE_AMT",  type: "number", editable: false, width: 150, cellClassName: this.cellClassName},
          { title: ("final_deduction"),  field: "FINAL_DEDUCT_PIT",  type: "number", editable: false, width: 150, cellClassName: this.cellClassName},
          { title: ("final_assessable_income"),  field: "FINAL_INCOME_BEFORE_TAX",  type: "number", editable: false, width: 150, cellClassName: this.cellClassName},
          { title: ("final_pit"),  field: "FINAL_INCOME_TAX",  type: "number", editable: false, width: 150, cellClassName: this.cellClassName},
          { title: ("final_pit_balance"),  field: "FINAL_INCOME_TAX_BALANCE",  type: "number", editable: false, width: 150, cellClassName: this.cellClassName},
          { title: ("final_pit_refund"),  field: "FINAL_INCOME_TAX_REFUND",  type: "number", editable: false, width: 150, cellClassName: this.cellClassName},
          { title: ("poa_yn"), field: "POA_YN", editable: true, type: "boolean", width: 100 , cellClassName: this.cellClassName},
          { title: ("by_hand"), field: "BYHAND_YN", editable: true, type: "boolean", width: 100 , cellClassName: this.cellClassName},
          { title: ("remark"), field: "REMARK", editable: true, type: "", width: 100 , cellClassName: this.cellClassName},
          { title: ("process_dt"), field: "PROCESS_DT", editable: false, type: "", width: 100 , cellClassName: this.cellClassName},
          { title: ("process_by"), field: "PROCESS_BY", editable: false, type: "", width: 100 , cellClassName: this.cellClassName},

          { title: ("pit_certificate_yn"), field: "PIT_CERTIFICATE_YN", editable: false, type: "boolean", width: 100 , cellClassName: this.cellClassName},
          { title: ("certificate_issue_dt"), field: "CER_ISSUE_DT", editable: false, type: "date", width: 100 , cellClassName: this.cellClassName},
          { title: ("certificate_status"), field: "CER_STATUS", editable: false, type: "list", width: 100, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstInvoiceStatus}, cellClassName: this.cellClassName }, 

        ];

      },

      createHeaderFD(){
          
          this.headerFD =
              [
                  { title: ("department"), field: "ORG_NM", editable: false, type: "", width: 140 },
                  { title: ("group"), field: "WORKGROUP_NM", editable: false, type: "", width: 140 },
                  { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", width: 140 },
                  { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 240 },
                  { title: ("relative_name"), field: "RELATIVE_NM", editable: true, type: "", width: 240 },
                  { title: ("dependant_birth_dt"), field: "BIRTH_DT", editable: true, type: "", width: 150 },                  
                   { title: ("relation"),  field: "RELATION",  type: "list", editable: true, width: 200, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.relationListGrid}},
                  { title: ("dependant_pit_no"), field: "TAX_NO_RELATIVE", editable: true, type: "", width: 150 },
                  { title: ("identity_card_no"), field: "PER_ID", editable: true, type: "", width: 170 },
                  { title: ("doc_no"), field: "BIRTH_CER_NO", editable: true, type: "", width: 100 },
                  { title: ("deduction"), field: "DEPEND_YN", editable: true, type: "boolean", width: 100 },
                  { title: ("from_month"), field: "FROM_MONTH", editable: true, type: "month", width: 100 },
                  { title: ("to_month"), field: "TO_MONTH", editable: true, type: "month", width: 100 },
                  { title: ("total_month"), field: "TOTAL_MONTH", editable: false, type: "number", width: 100 },
                  { title: ("by_hand"), field: "BYHAND_YN", editable: true, type: "boolean", width: 100 },
                  { title: ("remark"), field: "REMARK", editable: true, type: "", width: 200 },
              ];
      },


      cellClassName  (row, columnfield, value,rowdata) {
          if( rowdata.CER_STATUS == '00') { //SEND certificate save
              return "cell1031100Save";
          }
          if( rowdata.CER_STATUS == '40') { //CANCEL
              return "cell1031100UnSigned";
          }
          if(rowdata.CER_STATUS == '50') { //SIGNED
              return "cell1031100Signed";
          }
        },

      onselectEmployee(){
        this.$refs.employeeDialog.dialogIsShow = true;
      },

      selectEmployee(){
        this.$refs.employeeDialog2.dialogIsShow = true;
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

       onAdd(datas){
        if(datas && !Array.isArray(datas))
        {
          const selectedData = datas;
          
          let newRow = {
            PK: 0,
            THR_EMP_PK: selectedData.PK,
            ORG_NM: selectedData.ORG_NM,
            EMP_ID: selectedData.EMP_ID,
            // EMP_NAME: selectedData.FULL_NAME,
            FULL_NAME: selectedData.FULL_NAME,
            WORKGROUP_NM: selectedData.GROUP_NM,

            YEAR: this.selectedYear2,
            TCO_COMPANY_PK: this.selectedCompany,
            
            _rowstatus: 'i'
          };

          this.$refs.idGridFD.onAdd(newRow);
          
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
              // EMP_NAME: selectedData.FULL_NAME,
              FULL_NAME: selectedData.FULL_NAME,
              WORKGROUP_NM: selectedData.GROUP_NM,
              
              YEAR: this.selectedYear2,
              TCO_COMPANY_PK: this.selectedCompany,
            
              _rowstatus: 'i'
            };

            this.$refs.idGridFD.onAdd(newRow);
            
          });
        }
      },

       onSearch1() {
        let paramSearch1 = [this.selectedCompany,this.selectedOrg1,this.selectedGroup1, this.selectedNation1, this.selectedStatus1, this.selectedEmployeeType1, this.searchText1, 
                        this.selectedJoinFrom1, this.selectedJoinTo1, this.selectedLeftFrom1, this.selectedLeftTo1,this.selectedYear1,
                         this.selectedInvoiceNo,this.selectedInvoiceFrom,this.selectedInvoiceTo, this.selectedPoa, this.selectedByhand1 ];

        paramSearch1.map( x => {
          x = typeof x === 'string' ? x.replace("'","''") : x;
        });

        this.dsoPitFinalize.para = paramSearch1;
        this.$refs.idGridPF.onSearch(this.dsoPitFinalize);
        this.$refs.idGridPF.resizeColumns();
        
       },

      async onSearch2() {
        let paramSearch2 = [  this.selectedCompany,this.selectedOrg2,this.selectedGroup2, this.selectedNation2, this.selectedStatus2, this.selectedEmployeeType2, this.searchText2, 
                        this.selectedJoinFrom2, this.selectedJoinTo2, this.selectedLeftFrom2, this.selectedLeftTo2,this.selectedYear2,
                        this.selectedRelation, this.selectedRelationName, this.selectedByhand2 ];

        paramSearch2.map( x => {
          x = typeof x === 'string' ? x.replace("'","''") : x;
        });

        this.dsoFamilyDeduction.para = paramSearch2;
        await this.$refs.idGridFD.onSearch(this.dsoFamilyDeduction);
        this.$refs.idGridFD.resizeColumns();

        //vng-207 tim kiem gia tri duplicate
        let datas = [...this.$refs.idGridFD.getData()];
        this.duplicateFamily = this._findDuplicates(datas, ["TAX_NO_RELATIVE"]);
       },

       onShowDuplicate2(){
        this.$refs.idGridFD.setDataSource(this.duplicateFamily);
       },


      onDelete1(){
        let pa = [ this.selectedCompany, this.selectedOrg1,this.selectedGroup1, this.selectedNation1, this.selectedStatus1, this.selectedEmployeeType1, this.searchText1, 
                        this.selectedJoinFrom1, this.selectedJoinTo1, this.selectedLeftFrom1, this.selectedLeftTo1,this.selectedYear1,
                         this.selectedInvoiceNo,this.selectedInvoiceFrom,this.selectedInvoiceTo, this.selectedPoa, this.selectedByhand1 ];
        pa.map( x => {
                          x = typeof x === 'string' ? x.replace("'","''") : x;
                        }); 
        this.dsoPitFinalize.para = pa;
        this.$refs.idGridPF.onDelete(this.dsoPitFinalize);
        
      },

      onDelete2(){
        let pa = [  this.selectedCompany, this.selectedOrg2,this.selectedGroup2, this.selectedNation2, this.selectedStatus2, this.selectedEmployeeType2, this.searchText2, 
                        this.selectedJoinFrom2, this.selectedJoinTo2, this.selectedLeftFrom2, this.selectedLeftTo2,this.selectedYear2,
                        this.selectedRelation, this.selectedRelationName, this.selectedByhand2 ];
        pa.map( x => {
                  x = typeof x === 'string' ? x.replace("'","''") : x;
                });     
        this.dsoFamilyDeduction.para = pa;
        this.$refs.idGridFD.onDelete(this.dsoFamilyDeduction);
        
      },

      onSave1() {
        let pa = [ this.selectedCompany,this.selectedOrg1,this.selectedGroup1, this.selectedNation1, this.selectedStatus1, this.selectedEmployeeType1, this.searchText1, 
                        this.selectedJoinFrom1, this.selectedJoinTo1, this.selectedLeftFrom1, this.selectedLeftTo1,this.selectedYear1,
                         this.selectedInvoiceNo,this.selectedInvoiceFrom,this.selectedInvoiceTo, this.selectedPoa, this.selectedByhand1 ];
        pa.map( x => {
                  x = typeof x === 'string' ? x.replace("'","''") : x;
                });     

        this.dsoPitFinalize.para = pa;
        this.$refs.idGridPF.onSave(this.dsoPitFinalize);

      },

       async onSave2() {
        let pa = [  this.selectedCompany, this.selectedOrg2,this.selectedGroup2, this.selectedNation2, this.selectedStatus2, this.selectedEmployeeType2, this.searchText2, 
                        this.selectedJoinFrom2, this.selectedJoinTo2, this.selectedLeftFrom2, this.selectedLeftTo2,this.selectedYear2,
                        this.selectedRelation, this.selectedRelationName, this.selectedByhand2 ];

        pa.map( x => {
                  x = typeof x === 'string' ? x.replace("'","''") : x;
                });                        

        this.dsoFamilyDeduction.para = pa;
        this.$refs.idGridFD.onSave(this.dsoFamilyDeduction);

      },
      
      
      async getOrgList() 
      {
        this.orgList1 = await this._getOrgByUser(this.user.PK);
        this.selectedOrg1 = this.orgList1.length > 0 ?  this.orgList1[0].PK : this.selectedOrg1;

        this.orgList2 = await this._getOrgByUser(this.user.PK);
        this.selectedOrg2 = this.orgList2.length > 0 ?  this.orgList2[0].PK : this.selectedOrg2;
        
      },

      openOrgList(){
          this.$refs.orgDialog.dialogIsShow = true;
      },


      async onReport1(){
        let report_no = this.selectedReport1;
        let reportInfo = this.reportList1.find(x => x.CODE === report_no);
        let join_from = this.selectedJoinFrom1.replace(/[^0-9]/g, "");
        let join_to = this.selectedJoinTo1.replace(/[^0-9]/g, "");
        let left_from = this.selectedLeftFrom1.replace(/[^0-9]/g, "");
        let left_to = this.selectedLeftTo1.replace(/[^0-9]/g, "");
        let invoice_from = this.selectedInvoiceFrom.replace(/[^0-9]/g, "");
        let invoice_to = this.selectedInvoiceTo.replace(/[^0-9]/g, "");


        /*
          vng-207 20230605 report 10 pit income tax select month
          select month chi cho show detail, ko tinh lai master do rat phuc tap (user da confirm)
        */
        if(report_no ==='10') {
          this.dialogIsShow = true;
          this.confirmDialog = false;

          this.selectedFromMonthRpt = this.selectedYear1+"01";
          this.selectedToMonthRpt = this.selectedYear1+"12";

          while(this.dialogIsShow == true) {
            await this.wait(500);
          }

          if(!this.confirmDialog) return;
        }
       

        //vng-207 20230325=============================================
        // report income confirmation letter
        //printPOAIndividual
        if(report_no == "07") {
          await this.printIncomeConfirmLetter(this, reportInfo);
          return;
        }

        if(report_no == "08") {
          await this.printPOAIndividual(this, reportInfo);
          return;
        }

        if(report_no == "09") {
          await this.printPITSlip(this, reportInfo);
          return;
        }

        //end vng-207 20230325=========================================

        if (report_no ==='02' ||report_no ==='06' ||report_no ==='10')
        {   
            let paramSearch1=[];
            let selectedDataGrid = this.$refs.idGridPF.onSelectedData(false);
            selectedDataGrid = selectedDataGrid? selectedDataGrid: [];
            let result=[];


            let selectedDataGrids = [];
            if( !Array.isArray(selectedDataGrid))  {
              selectedDataGrids = [selectedDataGrid];
            }   else {
              selectedDataGrids = selectedDataGrid;
            }

            let selectedEmp = selectedDataGrids.map((q) => q["THR_EMP_PK"]);
            let p_thr_emp_pk = selectedEmp.join(",");

            paramSearch1 = [this.selectedCompany,this.selectedOrg1,this.selectedGroup1, this.selectedNation1, this.selectedStatus1, 
                                  this.selectedEmployeeType1, this.searchText1, join_from, join_to, left_from, left_to,this.selectedYear1,
                                  this.selectedInvoiceNo,invoice_from,invoice_to, this.selectedPoa, this.selectedByhand1,p_thr_emp_pk ];
            this.print(this, reportInfo, paramSearch1 );
        }  else  {
          if(report_no== "01") {
            let para =  [this.selectedCompany,this.selectedOrg1,this.selectedGroup1, this.selectedNation1, this.selectedStatus1, this.selectedEmployeeType1, this.searchText1, 
                        this.selectedJoinFrom1, this.selectedJoinTo1, this.selectedLeftFrom1, this.selectedLeftTo1,this.selectedYear1,
                         this.selectedInvoiceNo,this.selectedInvoiceFrom,this.selectedInvoiceTo, this.selectedPoa, this.selectedByhand1 ];
            await this.print1(this, reportInfo, this.selectedCompany, this.selectedYear1, para );

          } else {
            await this.print1(this, reportInfo, this.selectedCompany, this.selectedYear1 );
          }
           
        }

      },

       async onReport2(){},


       callbackOrg(data) {
          if(data) {
              this.selectedOrg1 = data.PK;
              this.selectedOrg2 = data.PK;

          }
      },

      async onGetCertificate(){
        this.$refs.idGridPF.onSet("_rowstatus", 'u', true);
        this.dsoGetCertificate.para = [ this.selectedCompany,this.selectedOrg1,this.selectedGroup1, this.selectedNation1, this.selectedStatus1, this.selectedEmployeeType1, this.searchText1, 
                        this.selectedJoinFrom1, this.selectedJoinTo1, this.selectedLeftFrom1, this.selectedLeftTo1,this.selectedYear1,
                         this.selectedInvoiceNo,this.selectedInvoiceFrom,this.selectedInvoiceTo, this.selectedPoa, this.selectedByhand1 ];

        this.$refs.idGridPF.onSave(this.dsoGetCertificate);
      },
        
    }
  }
</script>
<style>
    .cell1031100Save{
        background-color: #f9dfb4;
    }
    .cell1031100Signed{
        background-color: #bbfcd1;
    }
    .cell1031100UnSigned{
        background-color: #e3e6e4;
    }
</style>
