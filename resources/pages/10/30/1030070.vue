<template>
  <v-container fluid class="px-0 pt-0" >

    <v-row no-gutters>
      <v-col cols='12'>
        <v-card outlined tile v-resize="onResize" >
           <v-row align="center" class="px-2">
             <hr-basic-filter 
                :records="rowNum" :isRecords="false"
                @onsearch="onSearch" @onsave="onSave"  @ondelete="onDelete" :buttons="['save','delete', 'search']"
              ></hr-basic-filter>
           </v-row>

           <v-row align="center" class="px-2">
             <v-col cols='12' lg='3' class='pr-1'>
                <v-select dense cache-items hide-details outlined item-value="CODE" item-text="NAME" :label="$t('allowance')" :items="allowList" v-model="selectedAllow"></v-select>
             </v-col>
             <v-col cols='12' lg='3' class='pl-1 pr-1'>
               <date-picker :outlined="true" :type="'month'" @returnValue="selectedMonth = $event" :label="$t('work_mon')" ></date-picker>
             </v-col>
             <v-col cols="12" lg="3" class="text-right">
                <v-row no-gutters>
                 <v-col cols="12" lg="5" class="pr-1">
                   <v-select dense cache-items hide-details outlined item-value="CODE" item-text="NAME" :label="$t('set_data')" :items="setColumnList" v-model="selectedSetColumn"></v-select>
                 </v-col>
                 <!-- SET VALUE TEXT-->
                 <v-col cols="12" lg="6" class="pl-1" v-if="selectedSetColumn === 'AMOUNT' ">
                   <v-text-field clearable dense hide-details outlined  :label="$t('set_value')" v-model="setColumnValue" ></v-text-field>
                 </v-col>
                
                 <v-col cols="12" lg="6" class="pl-1" v-if="selectedSetColumn === 'BYHAND_YN' ">
                   <v-select dense cache-items hide-details outlined item-value="CODE" item-text="NAME" :label="$t('set_data')"  v-model="setColumnValue"
                          :items="byHandList"> 
                    </v-select>
                 </v-col>
                 <!-- SET VALUE SELECT -->

                 <v-col cols="12" lg="1" class="pl-1" >
                    <v-tooltip top>
                      <template v-slot:activator="{ on, attrs }">
                        <v-btn icon tile color="success" large v-bind="attrs"  v-on="on" @click='onSet'>
                          <v-icon large>mdi-arrow-down-box</v-icon>
                        </v-btn>
                      </template>
                      <span>Set</span>
                    </v-tooltip>
                    
                 </v-col>
               </v-row>
              </v-col>

              <v-col cols="12" lg="3" class="text-right">
                <v-row no-gutters>
                  <v-spacer></v-spacer>
                  <BaseButton btn_type="default" icon_type="attachment"  :btn_text="$t('import_from_excel')" @onclick="onImport" v-bind:disabled.sync="isProcessing"/>
                </v-row>
                <!-- <hr-import :label="$t('import_adjust')" 
                            :tempfile="'report/10/30/standard/tmp_1030070_import_unfix.xlsx'"
                            :proc="'HR_IMP_1030070_IMPORT_UNFIX'"
                            :start_row="3"
                            :add_param="imp_add_param"
                            :validate="imp_validate"
                ></hr-import> -->
              </v-col>
           </v-row>

           <v-row align="center"  no-gutters>
             <v-col cols="12">
                <v-card outlined tile >
                  <hr-grid ref='idGrid'
                    :editable="true" :multiselect='true'
                    :gridfilter='true' :height="limitHeight"
                    :header="header1" @rownum="setRowNum" 
                  ></hr-grid>
                </v-card>
             </v-col>
           </v-row>
         </v-card>
      </v-col>
    </v-row>

    <HRImportDialog ref="popupImport" :title="'import_unfix_allowance'" search-by="month"
      search-pro="HR_PRO_1031070_UNFIX_SEARCH" delete-pro="HR_PRO_1031070_UNFIX_DELETE"
      import-pro="HR_IMP_1031070_UNFIX_NEW" :import-para="['INDEX','EMP_ID','FULL_NAME','WORK_MON','ALLOWANCE_KIND','AMOUNT','NOTE']"
      validate-pro="HR_IMP_1031070_UNFIX_VALIDATE" :validate-para="['INDEX','EMP_ID','FULL_NAME','WORK_MON','ALLOWANCE_KIND','AMOUNT','NOTE']"
      :duplicate-para="['EMP_ID','WORK_MON','ALLOWANCE_KIND' ]"
      field-row="3" start-row="4" sequence-yn="Y"
      template="report/10/31/lt/tmp_1031070_import_unfix_lgl.xlsx"
      :prepareCommonData="prepareCommonDataImport"
      @callback="callbackImport"
    ></HRImportDialog>

</v-container>  
</template> 






<script>

  
  import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import DatePicker from '@/components/control/DatePicker';
  
  import HRImport from '@/components/part/10/controls/hr_import.vue';
  import HRImportDialog from '@/components/part/10/controls/hr_import_dialog_lgl.vue';

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      'hr-basic-filter' :HRBasicFilter ,
      'date-picker': DatePicker,
      'hr-import' :HRImport ,
      HRImportDialog
    },

    data: () => ({
      selectedTab: undefined,
      menu:false,
      menu2:false,
      menu3:false,
      selectedFromDate: new Date().toISOString().substr(0, 10),
      selectedToDate: new Date().toISOString().substr(0, 10),
      
      selectedSetColumn:'AMOUNT',
      setColumnValue:'',

      
      adjustTypeList:[],//HR0034
      adjustTypeGrid:[],//HR0034
      moneykindList:[], //HR0040

      selectedAllow:'ALL',
     

      //search tab 1
      companyList:[],
      rowNum:0,
      header1:[],
    
      gridAddPk:0,







        selectedMonth: new Date().toISOString().substr(0, 7),
        allowList:[],
        allowListGrid:[],
        byHandList:[]
      
      
    }),

    watch:{
      selectedSetColumn(value){
        if(value)
        {
           this.setColumnValue="";
        }
      },
      
    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      
      this.createHeader();
    },



    computed:
    {
      user: function()
      {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 300 },
     
      setColumnList(){
        return [  
          { CODE: 'AMOUNT', NAME: this.$t('amount') },
          { CODE: 'BYHAND_YN', NAME: this.$t('byhand_yn') },
        ]
      },
    },

    

    methods: {

      async prepareCommonData(){

        let parentCodes = [
            "HR0035"
        ] ;

        let listCommonCode = await this._getCommonCode2( parentCodes,  this.user.TCO_COMPANY_PK  );

        this.allowList = listCommonCode[0];
        this.allowListGrid = JSON.parse(JSON.stringify(this.allowList));
        this.allowList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });

        this.byHandList = [
            {CODE: 'Y', NAME: this.$t('y')},
            {CODE: 'N', NAME: this.$t('n')},
        ]

      },

      async createHeader(){

        await this.prepareCommonData();

        this.header1 = [
                { title: this.$t("org"),  field: "ORG_NM",  type: "", width: 200},
                { title: this.$t("emp_id"),  field: "EMP_ID",  type: ""},
                { title: this.$t("full_name"),  field: "FULL_NAME",  type: "", width: 250},
                { title: this.$t("allowance_kind"),  field: "ALLOWANCE_KIND",  type: "list", editable: false, width: 250, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.allowListGrid}},
                { title: this.$t("amount"),  field: "AMOUNT",  type: "", editable: true, format:"###,###,###.##", width: 150},
                { title: this.$t("byhand_yn"),  field: "BYHAND_YN",  type: "boolean", editable: true},
                { title: this.$t("remark"),  field: "NOTE",  type: "", width: 500, editable: true},
              ];

      },

      prepareCommonDataImport(){
        let _header = [
          { title: ("emp_id"),  field: "EMP_ID",  type: ""},
          { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250},
          { title: ("work_mon"),  field: "WORK_MON",  type: "month"},
          { title: ("allowance_kind"),  field: "ALLOWANCE_KIND",  type: "list", width: 150, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.allowListGrid}},
          { title: ("amount"),  field: "AMOUNT",  type: "", format:"###,###,###.##", width: 150},
          { title: ("remark"),  field: "NOTE",  type: "", width: 250},

          { title: ("_"), field: "THR_EMP_PK", visible: false, type: "" , editable: false },
        ];

        return {
          header: _header
        };
        },

      setRowNum(value){
        this.rowNum = value;
      },




      //tab 1 process===================================================================
      //================================================================================
      async onSearch(p_search) {

        let pa = p_search;
        pa.push(this.selectedAllow);
        pa.push(this.selectedMonth);
        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1030070_allowance',
          para: pa
        }

        this.$refs.idGrid.onSearch(dso);
      },

      onSet(){
        if( this.selectedSetColumn === 'AMOUNT' && isNaN(this.setColumnValue) ) {
            this.showNotification("danger", this.$t("please_input_number"), "", this.POPUP_ERROR_DELAY);
        }
        this.$refs.idGrid.onSet(this.selectedSetColumn, this.setColumnValue);
      },

     

      
      onDelete(p_search){
        let pa = p_search;
        pa.push(this.selectedAllow);
        pa.push(this.selectedMonth);

        this.$refs.idGrid.onSetAll("WORK_MON", this.selectedMonth, false);

        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1030070_allowance',
          updpro: 'hr_upd_1030070_allowance',
          para: pa,
          elname:[
            "_rowstatus", 'PK', 'THR_EMP_PK', 'WORK_MON', 'ALLOWANCE_KIND', 'AMOUNT', 'BYHAND_YN', 'NOTE'
          ],
        }

        this.$refs.idGrid.onDelete(dso);
      },

      async onSave(p_search) {
        let pa = p_search;
        pa.push(this.selectedAllow);
        pa.push(this.selectedMonth);

        this.$refs.idGrid.onSetAll("WORK_MON", this.selectedMonth, false);

        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1030070_allowance',
          updpro: 'hr_upd_1030070_allowance',
          para: pa,
          elname:[
            "_rowstatus", 'PK', 'THR_EMP_PK', 'WORK_MON', 'ALLOWANCE_KIND', 'AMOUNT', 'BYHAND_YN', 'NOTE'
          ],
        }

        this.$refs.idGrid.onSave(dso);

      },
      onImport(){
        this.$refs.popupImport.dialogIsShow = true;
      },

      callbackImport(seq) {
        setTimeout(() => {
          this.onSearch( this.$refs.filter.onGetFilterParam() )
        }, 500);
        
      },

    }
  }
</script>
