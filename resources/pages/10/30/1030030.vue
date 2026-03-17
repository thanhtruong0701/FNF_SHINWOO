<template>
  <v-container fluid class="px-0 pt-0" >

    <v-row no-gutters>
      <v-col cols='12'>
        <v-card outlined tile v-resize="onResize" >
           <v-row align="center" class="px-2">
             <hr-basic-filter 
                :records="rowNum" :isRecords="false"
                @onsearch="onSearch" @onsave="onSave" @onadd="onSelectEmployee" @ondelete="onDelete"
              ></hr-basic-filter>
           </v-row>

           <v-row align="center" class="px-2">
             <v-col cols='12' lg='3' class='pr-1'>
                <v-select dense cache-items hide-details outlined item-value="CODE" item-text="NAME" :label="$t('adj_type')" :items="adjustTypeList" v-model="selectedAdjust"></v-select>
             </v-col>
             <v-col cols='12' lg='3' class='pl-1 pr-1'>
               <v-row no-gutters>
                 <v-col cols="12" lg="6" class="pr-1">
                   <v-menu ref="menu"  v-model="menu" :close-on-content-click="false" :return-value.sync="selectedFromDate" transition="scale-transition" offset-y max-width="290px"  min-width="290px" >
                      <template v-slot:activator="{ on, attrs }">
                        <v-text-field v-model="selectedFromDate" :label="$t('from_dt')" readonly outlined hide-details dense v-bind="attrs" v-on="on" ></v-text-field>
                      </template>
                      <v-date-picker v-model="selectedFromDate" type="date" no-title scrollable >
                        <v-spacer></v-spacer>
                        <v-btn text color="primary" @click="menu = false" >Cancel</v-btn>
                        <v-btn text color="primary" @click="$refs.menu.save(selectedFromDate)" >OK</v-btn>
                      </v-date-picker>
                    </v-menu>
                 </v-col>
                 <v-col cols="12" lg="6" class="pl-1">
                   <v-menu ref="menu2"  v-model="menu2" :close-on-content-click="false" :return-value.sync="selectedToDate" transition="scale-transition" offset-y max-width="290px"  min-width="290px" >
                      <template v-slot:activator="{ on, attrs }">
                        <v-text-field v-model="selectedToDate" :label="$t('to_dt')" readonly outlined hide-details dense v-bind="attrs" v-on="on" ></v-text-field>
                      </template>
                      <v-date-picker v-model="selectedToDate" type="date" no-title scrollable >
                        <v-spacer></v-spacer>
                        <v-btn text color="primary" @click="menu2 = false" >Cancel</v-btn>
                        <v-btn text color="primary" @click="$refs.menu2.save(selectedToDate)" >OK</v-btn>
                      </v-date-picker>
                    </v-menu>
                 </v-col>
               </v-row>
             </v-col>
             <v-col cols="12" lg="3" class="text-right">
                <v-row no-gutters>
                 <v-col cols="12" lg="5" class="pr-1">
                   <v-select dense cache-items hide-details outlined item-value="CODE" item-text="NAME" :label="$t('set_data')" :items="setColumnList" v-model="selectedSetColumn"></v-select>
                 </v-col>
                 <!-- SET VALUE TEXT-->
                 <v-col cols="12" lg="6" class="pl-1" v-if="selectedSetColumn === 'ADJ_AMT' || selectedSetColumn === 'NOTE'">
                   <v-text-field clearable dense hide-details outlined  :label="$t('set_value')" v-model="setColumnValue" ></v-text-field>
                 </v-col>
                 <!-- SET VALUE DATE -->
                  <v-col cols="12" lg="6" class="pl-1" v-if="selectedSetColumn === 'ADJ_DT'">
                   <v-menu ref="menu3"  v-model="menu3" :close-on-content-click="false" :return-value.sync="setColumnValue" transition="scale-transition" offset-y max-width="290px"  min-width="290px" >
                      <template v-slot:activator="{ on, attrs }">
                        <v-text-field v-model="setColumnValue" :label="$t('set_value')" readonly outlined hide-details dense v-bind="attrs" v-on="on" ></v-text-field>
                      </template>
                      <v-date-picker v-model="setColumnValue" type="date" no-title scrollable >
                        <v-spacer></v-spacer>
                        <v-btn text color="primary" @click="menu3 = false" >Cancel</v-btn>
                        <v-btn text color="primary" @click="$refs.menu3.save(setColumnValue)" >OK</v-btn>
                      </v-date-picker>
                    </v-menu>
                 </v-col>
                 <v-col cols="12" lg="6" class="pl-1" v-if="selectedSetColumn === 'MONEY_KIND' || selectedSetColumn === 'ADJ_TYPE'">
                   <v-select dense cache-items hide-details outlined item-value="CODE" item-text="NAME" :label="$t('set_data')" 
                          :items="selectedSetColumn === 'MONEY_KIND' ? moneykindList : adjustTypeGrid" v-model="setColumnValue">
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
                <hr-import :label="$t('import_adjust')" 
                            :tempfile="'report/10/30/standard/tmp_1030030_import_adjust.xlsx'"
                            :proc="'HR_IMP_1030030_ADJUST_SALARY'"
                            :start_row="3"
                            :add_param="imp_add_param"
                            :validate="imp_validate"
                ></hr-import>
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
    <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBackData="onAdd" :multiSelectMode="true"></employee-dialog>
</v-container>  
</template> 






<script>

  
  import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import EmployeeDialog from '@/components/dialog/EmployeeDialog';

  import HRImport from '@/components/part/10/controls/hr_import.vue';
  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-grid' :HRBasicGrid ,
      'hr-basic-filter' :HRBasicFilter ,
      'employee-dialog':EmployeeDialog,
      'hr-import' :HRImport ,
    },

    data: () => ({
      selectedTab: undefined,
      employeeDialog: false,
      menu:false,
      menu2:false,
      menu3:false,
      selectedFromDate: new Date().toISOString().substr(0, 10),
      selectedToDate: new Date().toISOString().substr(0, 10),
      
      selectedSetColumn:'ADJ_DT',
      setColumnValue:'',

      
      adjustTypeList:[],//HR0034
      adjustTypeGrid:[],//HR0034
      moneykindList:[], //HR0040

      selectedAdjust:'ALL',
     

      //search tab 1
      companyList:[],
      rowNum:0,
      header1:[],
    
      gridAddPk:0,
      
      //import
      imp_validate: "",
      imp_add_param: []
    }),

    watch:{
      selectedSetColumn(value){
        if(value)
        {
           this.setColumnValue="";
        }
      },
      selectedAdjust(value){
        if(!value || value === "ALL" ) {
          this.imp_validate = "please_select_adjust_type_to_import";
        } else {
          this.imp_validate = "";
          this.imp_add_param = [value];
        }
      }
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
      limitHeight2() { return this.windowHeight - 360 },
      buttonCustom2(){
        return [
          { name: "Create", action: 'CREATE' },
          { name: "Delete", action: 'DELETE' }
        ]
      },
      setColumnList(){
        return [  
          { CODE: 'ADJ_DT', NAME: this.$t('adj_dt') },
          { CODE: 'ADJ_TYPE', NAME: this.$t('adj_type') },
          { CODE: 'ADJ_AMT', NAME: this.$t('adj_amt') },
          { CODE: 'MONEY_KIND', NAME: this.$t('money_kind') },
          { CODE: 'NOTE', NAME: this.$t('note') }
        ]
      },
    },

    filters: {
      formatOrg(value, orgList) {
        let text = ''
        const found = orgList.find(item => item.PK === value)
        if(found) {
          text = found.TEXT.replace(/\./g, '')
        }
        return text
      }
    },

    methods: {

      async prepareCommonData(){

        let parentCodes = [
            "HR0034", "HR0040"
        ] ;

        let listCommonCode = await this._getCommonCode2( parentCodes,  this.user.TCO_COMPANY_PK  );

        this.adjustTypeGrid = listCommonCode[0];
        this.moneykindList = listCommonCode[1];

        this.adjustTypeList = JSON.parse(JSON.stringify(this.adjustTypeGrid));
        this.adjustTypeList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });

        this.imp_validate = "please_select_adjust_type_to_import";
      },

      async createHeader(){

        await this.prepareCommonData();

        this.header1 = [
                { title: this.$t("org"),  field: "ORG_NM",  type: "", width: 200},
                { title: this.$t("emp_id"),  field: "EMP_ID",  type: ""},
                { title: this.$t("full_name"),  field: "FULL_NAME",  type: "", width: 250},
                { title: this.$t("adj_dt"),  field: "ADJ_DT",  type: "date", editable: true},
                { title: this.$t("adj_type"),  field: "ADJ_TYPE",  type: "list", editable: true, width: 250, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.adjustTypeGrid}},
                { title: this.$t("adj_amt"),  field: "ADJ_AMT",  type: "", editable: true, format:"###,###,###.##"},
                { title: this.$t("money_kind"),  field: "MONEY_KIND",  type: "list", editable: true, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.moneykindList}},
                { title: this.$t("cal_tax_yn"),  field: "CAL_TAX_YN",  type: "boolean", editable: true},
                { title: this.$t("note"),  field: "NOTE",  type: "", width: 300, editable: true},
              ];

      },

      

      setRowNum(value){
        this.rowNum = value;
      },




      //tab 1 process===================================================================
      //================================================================================
      async onSearch(p_search) {

        let pa = p_search;
        pa.push(this.selectedAdjust);
        pa.push(this.selectedFromDate.replace(/[^0-9]/g,''));
        pa.push(this.selectedToDate.replace(/[^0-9]/g,''));
        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1030030_salary_adjust',
          para: pa
        }

        this.$refs.idGrid.onSearch(dso);
      },

      onSet(){
        let setValue = this.selectedSetColumn === 'ADJ_DT' ? this.setColumnValue.replace(/[^0-9]/g,'') : this.setColumnValue ;
        this.$refs.idGrid.onSet(this.selectedSetColumn, setValue);
      },

      onSelectEmployee(){
        this.$refs.employeeDialog.dialogIsShow = true
      },

      onAdd(datas){
        if(datas && !Array.isArray(datas))
        {
          const selectedData = datas;

          let newRow = {
            PK: this.gridAddPk--,
            THR_EMP_PK: selectedData.PK,
            ORG_NM: selectedData.ORG_NM,
            EMP_ID: selectedData.EMP_ID,
            FULL_NAME: selectedData.FULL_NAME,
            _rowstatus: 'i'
          };

          this.$refs.idGrid.onAdd(newRow);
        }
        else
        {
          // xu ly array
          datas.forEach(x => {
            const selectedData = x;

            let newRow = {
              PK: this.gridAddPk--,
              THR_EMP_PK: selectedData.PK,
              ORG_NM: selectedData.ORG_NM,
              EMP_ID: selectedData.EMP_ID,
              FULL_NAME: selectedData.FULL_NAME,
              _rowstatus: 'i'
            };

            this.$refs.idGrid.onAdd(newRow);
          });
        }
      },

      onDelete(p_search){
        let pa = p_search;
        pa.push(this.selectedAdjust);
        pa.push(this.selectedFromDate.replace(/[^0-9]/g,''));
        pa.push(this.selectedToDate.replace(/[^0-9]/g,''));

        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1030030_salary_adjust',
          updpro: 'hr_upd_1030030_salary_adjust',
          para: pa,
          elname:[
            "_rowstatus", 'PK', 'THR_EMP_PK', 'FULL_NAME', 'ADJ_DT', 'ADJ_TYPE', 'ADJ_AMT', 'MONEY_KIND', 'CAL_TAX_YN', 'NOTE'
          ],
        }

        this.$refs.idGrid.onDelete(dso);
      },

      async onSave(p_search) {
        let pa = p_search;
        pa.push(this.selectedAdjust);
        pa.push(this.selectedFromDate.replace(/[^0-9]/g,''));
        pa.push(this.selectedToDate.replace(/[^0-9]/g,''));

        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1030030_salary_adjust',
          updpro: 'hr_upd_1030030_salary_adjust',
          para: pa,
          elname:[
            "_rowstatus", 'PK', 'THR_EMP_PK', 'FULL_NAME', 'ADJ_DT', 'ADJ_TYPE', 'ADJ_AMT', 'MONEY_KIND', 'CAL_TAX_YN', 'NOTE'
          ],
          requirecol:[
            'ADJ_DT', 'ADJ_TYPE', 'ADJ_AMT', 'MONEY_KIND'
          ]
        }

        this.$refs.idGrid.onSave(dso);

      },

    }
  }
</script>
