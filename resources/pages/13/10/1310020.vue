<template>
  <v-container fluid class="px-0 pt-0"  v-resize="onResize">
      <GwGridLayout dense colsPerRow="4" @callBackHeight="gridHeight = _calculateHeight($event,85)">
          <HROrg colspan="3" :lstData="lstOrg" v-model="selectedOrg" @orgchanged="orgchanged"></HROrg>
          <BaseSelect colspan="3" :outlined="true" item-value="PK" item-text="TEXT" :label="$t('workgroup')" :lstData="lstWg" v-model="selectedWg"> </BaseSelect>
          <v-row no-gutters colspan="3">
              <v-col cols="12" lg="6" class="pr-1">
                  <BaseSelect colspan="3" :outlined="true" :label="$t('nation')" v-model="selectedNation" :lstData="lstNation" item-text="NAME" item-value="CODE"   />
              </v-col>
              <v-col cols="12" lg="6" class="pl-1">
                  <BaseSelect colspan="3" :outlined="true" :label="$t('status')" v-model="selectedStatus" :lstData="lstStatus" item-text="NAME" item-value="CODE"   />
              </v-col>
          </v-row>


          <GwFlexBox colspan="3"  class="py-1" justify="end">
              <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch"/>
              <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onProcessConfirm('SAVE', onSave)"/>
          </GwFlexBox>

          <v-row no-gutters colspan="3">
              <v-col cols="12" lg="6" class="pr-1">
                <BaseSelect :outlined="true" :label="$t('employee_type')" v-model="selectedEmpType" :lstData="lstEmpType" item-text="NAME" item-value="CODE"   />
              </v-col>
              <v-col cols="12" lg="6" class="pl-1">
                <BaseInput  :outlined="true" :clearable="false"  :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch"  ></BaseInput>
              </v-col>
          </v-row>

          <v-row no-gutters colspan="3">
              <v-col cols="12" lg="6" class="pr-1">
                <BaseSelect :label="$t('doc_status')" :outlined="true" v-model="selectedDocStatus" :lstData="lstDocStatus"  item-text="NAME" item-value="CODE"  />
              </v-col>
              <v-col cols="12" lg="6" class="pl-1">
                <BaseInput  :outlined="true" :clearable="false"  :label="$t('doc_no')" v-model="selectedDocNo" @keyPressEnter="onSearch"  ></BaseInput>
              </v-col>
          </v-row>

          <v-row no-gutters colspan="3">
              <v-col cols="12" lg="6" class="pr-1">
                <BaseDatePicker v-model="selectedFromDate" outlined  :label="$t('absence_from')"  class="px-0" :clearable="false" start></BaseDatePicker>
              </v-col>
              <v-col cols="12" lg="6" class="pl-1">
                <BaseDatePicker v-model="selectedToDate" outlined  :label="$t('absence_to')" default class="px-0" :clearable="false"></BaseDatePicker>
              </v-col>
          </v-row>

          <v-row no-gutters align="center" justify="center" colspan="3">
            <v-col cols="12" :lg="4" class="px-1 ">
                <table class="" width="100%">
                    <tr>
                        <td><BaseSelect :label="$t('set_doc_status')" :outlined="true" v-model="selectedDocStatusSet" :lstData="lstDocStatusSet"  item-text="NAME" item-value="CODE"  /></td>
                        <td width="25px"><BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')"  @onclick="onSetGrid('CONFIRM')" /></td>
                    </tr>
                </table>
            </v-col>
              <v-col cols="12" :lg="8" class="px-1 ">
                <table class="" width="100%">
                    <tr>
                        <td><BaseInput :outlined="true" :label="$t('confirm_note')" v-model="selectedConfirmNote" class="white" /></td>
                        <td width="25px"><BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')"  @onclick="onSetGrid('CONFIRM_NOTE')" /></td>
                    </tr>
                </table>
            </v-col>
          </v-row>
          

          <BaseGridView :headertype="1" ref='idGrid'  colspan="12"
              :height="gridHeight" :header="header" 
              :editable="true" :id="'idGrid'"  
          ></BaseGridView>

      </GwGridLayout>
  </v-container>  
</template>


<script>
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
  import HROrg from '@/components/part/10/controls/hr_organization.vue';
  export default {
      layout: 'default',
      middleware: 'user',
      components: { 
          'hr-basic-filter' :HRBasicFilter ,
          'employee-dialog' :EmployeeDialog ,
          HROrg,
      },

  
      data: () => ({
          header:[],
          lstOrg:[],
          lstNation:[],
          lstStatus:[],
          lstEmpType:[],
          lstWg: [],
          lstDocType:[],
          lstDocStatus:[],
          lstConfirm:[],
          lstAbs:[],
          lstDocStatusSet:[],

          gridHeight: 0,
          isPrinting:false,
          selectedCompany:null,
          selectedOrg:null,
          selectedNation:null,
          selectedStatus:null,
          selectedEmpType:null,
          searchText:'',
          selectedWg:null,
          selectedDocType:null,
          selectedDocStatus:null,
          selectedDocNo:"",
          selectedFromDate:null,
          selectedToDate: null,
          selectedDocStatusSet:null,
          selectedConfirmNote: null,

          dso:{
            type: 'grid',
            selpro: 'ea_sel_1310020_manager_abs',
            updpro: 'ea_upd_1310020_manager_abs',
            elname: [
                "_rowstatus", "TED_EDOC_MASTER_V2_PK", "PK", "CONFIRM", "CONFIRM_NOTE"
            ]
        },
      }),
      watch: {
          
      },
  
      computed: {
          user: function () {
              return this.$store.getters["auth/user"];
          },
          limitHeight() {
              return this.windowHeight / 3 * 2
          },
      },
  
      async created() {
          this.lstOrg = await this._getOrgByUser(this.user.PK);
          this.prepareCommonData();
      },
  
      methods: {
          async prepareCommonData(){
            this.lstDocStatus = [
              { CODE: 'W', NAME: this.$t("waiting")}, 
              { CODE: 'C', NAME: this.$t("confirm")},
              { CODE: 'R', NAME: this.$t("reject")},
              { CODE: 'ALL', NAME: this.$t('select_all')},
            ];

            this.lstConfirm = [
              { CODE: ' ', NAME: ' '},
              { CODE: 'CONFIRM', NAME: this.$t("confirm")},
              { CODE: 'REJECT', NAME: this.$t("reject")},
            ];

            this.lstDocStatusSet = [
              { CODE: 'CONFIRM', NAME: this.$t("confirm")},
              { CODE: 'REJECT', NAME: this.$t("reject")},
            ];
          },

          async orgchanged(org_pk, org){
              if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
                  this.selectedCompany = org["TCO_COMPANY_PK"];

                  let parentCodes = [
                      "HR0009","HR0022", "HR0017", 'HR0003'
                  ] ;
                  let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany);

                  this.lstNation = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[0], ];
                  this.lstStatus = [{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[1], ];
                  this.lstEmpType =[{ CODE:'ALL', NAME:this.$t("select_all") }, ...listCommonCode[2], ];
                  this.lstAbs = [...listCommonCode[3] ]
                  try {this.lstWg = [{ PK:'ALL', TEXT:this.$t("select_all") }, ...(await this._getWorkGroup(this.selectedCompany))];} catch{}

                  this.selectedStatus = 'A';


                  this.header  = [
                    { title: this.$t("DOC_NO"), field: "DOC_NO", editable: false, type: "", width: 180, fixed:true},
                    { title: this.$t("CONFIRM"), field: "CONFIRM", editable: true,  type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstConfirm }, width: 70, fixed:true},
                    { title: this.$t("CONFIRM_NOTE"), field: "CONFIRM_NOTE", editable: true, type: "", width: 150, fixed:true},
                    { title: this.$t("CONFIRM_DT"), field: "CONFIRM_DT", editable: false, type: "", width: 180,  fixed:true},
                    { title: this.$t("EMP_ID"), field: "EMP_ID", editable: false, type: "", width: 100, fixed:true},
                    { title: this.$t("FULL_NAME"), field: "FULL_NAME", editable: false, type: "", width: 180},

                    { title: this.$t("ABSENCE_DT")	, field: "ABSENCE_DT"	, editable: false, type: "date"},
                    { title: this.$t("ABSENCE_TYPE"), field: "ABSENCE_TYPE"	, editable: false, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.lstAbs }, width: 150},
                    { title: this.$t("ABSENCE_TIME"), field: "ABSENCE_TIME"	, editable: false, type: ""},
                    
                    { title: this.$t("DATE_IN")		, field: "DATE_IN"		, editable: false, type: "date", group1: this.$t("real_time")},
                    { title: this.$t("TIME_IN")		, field: "TIME_IN"		, editable: false, type: "time", group1: this.$t("real_time")},
                    { title: this.$t("DATE_OUT")	, field: "DATE_OUT"		, editable: false, type: "date", group1: this.$t("real_time")},
                    { title: this.$t("TIME_OUT")	, field: "TIME_OUT"		, editable: false, type: "time", group1: this.$t("real_time")},
                    { title: this.$t("REG_DATE_IN")	, field: "REG_FROM_DT"	, editable: false, type: "date", group1: this.$t("reg_time")},
                    { title: this.$t("REG_TIME_IN")	, field: "REG_FROM_TIME"	, editable: false, type: "time", group1: this.$t("reg_time")},
                    { title: this.$t("REG_DATE_OUT"), field: "REG_TO_DT"	, editable: false, type: "date", group1: this.$t("reg_time")},
                    { title: this.$t("REG_TIME_OUT"), field: "REG_TO_TIME"	, editable: false, type: "time", group1: this.$t("reg_time")},
                    { title: this.$t("REASON")		, field: "REASON"		, editable: false, type: "", width: 250},
                    { title: this.$t("REMARK")		, field: "REMARK"		, editable: false, type: "", width: 250},
                ];

              }
          },

          onSetGrid(col){
              let val = "";
            switch(col) {
                case "CONFIRM":{
                    val = this.selectedDocStatusSet;
                    break;
                }
                case "CONFIRM_NOTE":{
                    val = this.selectedConfirmNote;
                    break;
                }
            }

            this.$refs.idGrid.onSet(col, val);
          },
  
          getParameter() {
              let pa = [
                this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedEmpType, this.searchText
                , this.selectedWg, this.selectedDocStatus, this.selectedDocNo, this.selectedFromDate, this.selectedToDate
              ];
              return pa;
          },
  
          async onSearch(){
            this.dso.para = this.getParameter();
            this.$refs.idGrid.onSearch(this.dso);
          },
  
          async onSave() {
            this.dso.para = this.getParameter();
            this.$refs.idGrid.onSave(this.dso);
          },
      },
  }
  </script>