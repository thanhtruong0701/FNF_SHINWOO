<template>
  <v-container fluid class="px-0 pt-0">    
    <v-row align="center" justify="space-between" no-gutters  v-show="true" >
       <v-col md="4" class="pa-1 py-0">
          <v-card class="pa-1 py-0" outlined tile :height="heightLeft" >
            <v-row align="center" justify="space-between" no-gutters class="py-1">
                <v-col md="9" class="px-2 py-1" align="right">
                                  <v-select
                                      v-model="cboCompany"
                                      :label="$t('company')"
                                      :items="lstCompany"
                                      item-value="PK"
                                      item-text="TEXT"                                      
                                      dense
                                      
                                      hide-details
                                  />
                </v-col> 
                 <v-col md="3" class="px-2 py-1" align="right">
                  <v-row justify="end" class="mr-1">          
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch('grdUser01')"/>
                  </v-row>   
                </v-col>
                                    
            </v-row>
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="9" class="px-2 py-1">               
                  <BaseInput :label="$t('Consignor')" v-model="txtPartnerSearch" @keyPressEnter="onSearch('grdUser01')" />                                                 
              </v-col>            
              <v-col md="3" class="px-2 py-1">  
                                  <v-select                
                                    :label="$t('Consignor_type')"
                                    v-model="cboPartnerType"                   
                                    item-value="CODE"
                                    item-text="NAME"
                                    :items="lstPartnerType"                                                   
                                    dense                                    
                                    hide-details

                                  />   
                </v-col>           
            </v-row>
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="12" class="py-1">
                <DataGridView
                    column-resizing-mode="widget"
                    ref="grdUser01"                   
                    sel_procedure="LG_SEL_CS10060_01_NOCACHE"
                    upd_procedure=""
                    select_mode="Single"
                    :auto_load="false"                  
                    :max_height="heightGrdUser"                         
                    @cellClick="onCellCickgrdUser01"

                    :filter_paras="[cboCompany, cboPartnerType, txtPartnerSearch]"                   
                    :update_paras="[]"
                    :header="[  
                      {dataField: 'PARTNER_ID',caption: this.$t('CONSIGNOR_ID'), allowEditing: false }, 
                      {dataField: 'PARTNER_NAME',caption: this.$t('CONSIGNOR_NAME'), allowEditing: false },  
                      {dataField: 'TAX_CODE',caption: this.$t('TAX_CODE'), allowEditing: false },  
                      {dataField: 'ADDR1',caption: this.$t('ADDRESS'), allowEditing: false },                                                         
                    ]"                        
                />               
              </v-col>
            </v-row>
            <v-divider class="my-2"></v-divider>
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="5" class="px-2 py-1">
                <BaseSelect
                  :label="$t('storage_type')"
                  v-model="locatoinStorageType01"
                  :lstData="lstStorageType"
                  item-text="NAME"
                  item-value="CODE"
                  
                />               
              </v-col>              
              <v-col md="7" class="px-2 py-1" align="right">                  
                <v-row justify="end" class="mr-1">          
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch('grdEntry01')"/>
                  <BaseButton icon_type="view" :btn_text="$t('view')" :disabled="isProcessing" @onclick="onPopup('grdEntry01')"/>
                  <BaseButton icon_type="confirm" :btn_text="$t('select')" :disabled="isProcessing" @onclick="onMSelect('grdEntry01')"/>
                </v-row>   
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="5" class="px-2 py-1">
                 <BaseInput
                  v-model="locatoinStorageName01"
                  :label="$t('storage_name')"
                  @keyPressEnter="onSearch('grdEntry01')" 
                />     
              </v-col>              
              <v-col md="7" class="px-2 py-1" align="right">                  
                <BaseInput v-model="locatoinLocID01" :label="$t('loc_id')" @keyPressEnter="onSearch('grdEntry01')"  />   
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="12" class="py-1">
                <DataGridView
                    column-resizing-mode="widget"
                    ref="grdEntry01"                   
                    sel_procedure="LG_SEL_CS10060_02_NOCACHE"
                    upd_procedure=""
                    select_mode="MultipleHideBox"
                    :auto_load="false"                  
                    :max_height="heightGrdUser"                         
                    @cellDblClick="onCellDblCickgrdEntry01" 
                    :filter_paras="[ locatoinStorageType01,locatoinStorageName01,locatoinLocID01]"                   
                    :update_paras="[]"
                    :header="[
                    {
                      dataField: 'LOCATION_ID',
                      caption: $t('location_id'),
                      allowEditing: false,
                    },
                    {
                      dataField: 'STATUS',
                      caption: $t('loc_status'),
                      allowEditing: false,
                    },
                    {
                      dataField: 'STORAGE_TYPE_NM',
                      caption: $t('storage_type_nm'),
                      allowEditing: false,
                    },
                    {
                      dataField: 'STRG_ID',
                      caption: $t('strg_id'),
                      allowEditing: false,
                    },
                    {
                      dataField: 'STRG_NAME',
                      caption: $t('strg_name'),
                      allowEditing: false,
                    },
                    {
                      dataField: 'STORAGE_TYPE',
                      caption: $t('storage_type'),
                      allowEditing: false,
                    }                   
                ]"                      
                />          
              </v-col>
            </v-row>
          </v-card>
        </v-col>
        <v-col md="8" class="pa-1">
          <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="3" class="px-2 py-1">
                <BaseInput :label="$t('Consignor_ID')" v-model="txtConsignorID01" readonly />
              </v-col>
              <v-col md="4" class="px-2 py-1">
                <BaseInput :label="$t('Consignor_Name')" v-model="txtConsignorName01" readonly />
              </v-col>
              <v-col md="5" class="px-2 py-1" align="right">
                  <v-row justify="end" class="mr-1">          
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch('grdMapp01')"/>
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onDelete('grdMapp01')"/>
                  <BaseButton icon_type="undelete" :btn_text="$t('Un_delete')" :disabled="isProcessing" @onclick="onUnDelete('grdMapp01')"/> 
                  <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onSaveMap('grdMapp01')"/>                                                              
                </v-row> 
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="2" class="px-2 py-1">
                                <v-checkbox
                                    dense
                                    hide-details
                                    class="mt-0"
                                    :color="currentTheme"
                                    :label="$t('Search All')"
                                    v-model="chkAll"
                                    true-value="Y" false-value="N"
                                />
                            </v-col>     
              <v-col md="2" class="px-2 py-1">
                <BaseSelect
                  :label="$t('storage_type')"
                  v-model="locatoinStorageType02"
                  :lstData="lstStorageType"
                  item-text="NAME"
                  item-value="CODE"  
                  :text_all="$t('all')"                
                />               
              </v-col>                            
              <v-col md="4" class="px-2 py-1">
                 <BaseInput
                  v-model="locatoinStorageName02"
                  :label="$t('storage_name')"
                  @keyPressEnter="onSearch('grdMapp01')" 
                />     
              </v-col>              
              <v-col md="4" class="px-2 py-1" align="right">                  
                <BaseInput v-model="locatoinLocID02" :label="$t('loc_id')" @keyPressEnter="onSearch('grdMapp01')" />   
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="12" class="py-1">
                <DataGridView
                    column-resizing-mode="widget"
                    ref="grdMapp01"                   
                    sel_procedure="LG_SEL_CS10060_03_NOCACHE"
                    upd_procedure="LG_UPD_CS10060_03"
                    select_mode="MultipleHideBox"
                    :auto_load="false"                  
                    :max_height="heightGrdMapp"  
                     @setDataSource="onAfterLoadGrid('grdMapp01')"                       
                    :filter_paras="[txtConsignorPK, chkAll,  locatoinStorageType02,locatoinStorageName02,locatoinLocID02  ]"                   
                    :update_paras="[
                        'PK',
                        'PRIORITY',
                        'PARTNER_ID',
                        'PARTNER_NAME',
                        'LOCATION_ID',
                        'STATUS',
                        'STORAGE_TYPE_NM',
                        'STRG_ID',
                        'STRG_NAME',
                        'STORAGE_TYPE',
                        'FROM_DT',
                        'TO_DT',
                        'USE_YN',
                        'TCO_BUSPARTNER_PK',
                        'TLG_WMS_LOCATION_PK'
                    ]"
                    :header="[  
                       {dataField: 'PRIORITY',caption: this.$t('PRIORITY'), allowEditing: true, formatFloat:'0' }, 
                       {dataField: 'PARTNER_ID',caption: this.$t('CONSIGNOR_ID'), allowEditing: false }, 
                       {dataField: 'PARTNER_NAME',caption: this.$t('CONSIGNOR_NAME'), allowEditing: false },  
                       {dataField: 'LOCATION_ID',caption: $t('location_id'),allowEditing: false},
                        { dataField: 'STATUS',caption: $t('loc_status'),allowEditing: false},
                        {dataField: 'STORAGE_TYPE_NM',caption: $t('storage_type_nm'),allowEditing: false},
                        {dataField: 'STRG_ID',caption: $t('strg_id'),allowEditing: false, visible: false },
                        {dataField: 'STRG_NAME',caption: $t('strg_name'), allowEditing: false, },
                        {dataField: 'STORAGE_TYPE',caption: $t('storage_type'),allowEditing: false,},
                        {dataField: 'FROM_DT',caption: $t('FROM_DT'),allowEditing: true, dataType: 'date'},
                        {dataField: 'TO_DT',caption: $t('TO_DT'),allowEditing: true, dataType: 'date'},
                        {dataField: 'USE_YN',caption: $t('USE_YN'),allowEditing: false, dataType: 'checkbox'},                       
                    ]"                     
                />        
               
              </v-col>
            </v-row>
          </v-card>
        </v-col>
     
    </v-row>
  </v-container>  
</template> 

<script>

export default {
  layout: 'default',
  middleware: 'user',

  components: {},

  data: () => ({
    lstCompany: [],
    lstPartnerType: [],
    lstStorageType: [],

    dsGrdUser: [],
    dsGrdWarehouse: [],
    dsGrdMapping: [],
    
    cboCompany: "",
    cboPartnerType: "",
    txtPartnerSearch: "",

    locatoinStorageType01: "",
    locatoinStorageName01: "",
    locatoinLocID01: "",

    locatoinStorageType02: "",
    locatoinStorageName02: "",
    locatoinLocID02: "",

    chkAll: "N",

    txtConsignorPK: "",   
    PARTNER_SEARCH: "",
    txtConsignorID01: "",
    txtConsignorName01: "",
   
    txtRefresh: 0
  }),

   mounted() {
    this.onResize();
  },

 created() {
    /*TODO: */
    this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    this.getListCodes(); 
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdUser() { return this.windowHeight * 0.3 },
    heightGrdEntry() { return this.windowHeight * 0.3 },
    heightGrdMapp() { return this.windowHeight * 0.73 },
    heightLeft() { return this.windowHeight * 0.85  },    
  },

  watch: {
    
  },
  methods: {
    onCellCickgrdUser01(e) {      
      this.txtConsignorPK = e.data.PK;
      this.txtConsignorID01 = e.data.PARTNER_ID;
      this.txtConsignorName01 = e.data.PARTNER_NAME;
      this.onSearch('grdMapp01');
      //this.onSearch('grdEntry01');
    },
    onCellCickgrdUser03(e) {      
      this.txtGRD1PK03 = e.data.PK;
      this.txtUserID03 = e.data.USER_ID;
      this.txtEmp03 = e.data.USER_NAME;
      this.onSearch('grdMapp03');
      this.onSearch('grdEntry03');
    },

    onCellCickgrdEntry05(e) {      
      this.txtGRD1PK05 = e.data.PK;
      this.txtUserID05 = e.data.PARTNER_ID;
      this.txtEmp05 = e.data.PARTNER_NAME;
      this.onSearch('grdMapp05');
      this.onSearch('grdUser05');
    },


    onCellDblCickgrdEntry01(e)
    {
      this.onMSelect('grdEntry01');
    },
    onAfterLoadGrid(pos)
    {    
      switch(pos)
      {
          case'grdMapp01':
            if (this.txtRefresh == 1)
            {
              this.txtRefresh = 0;
              this.$refs.grdEntry01.loadData() ;
            }              
          break;
         
      }
    },
    //============================================
    onSearch(pos)
    {
      switch(pos)
      {
          case'grdUser01':
              this.$refs.grdUser01.loadData() ;
          break;
          case'grdEntry01':
              this.$refs.grdEntry01.loadData() ;
          break; 
          case'grdMapp01':
              this.$refs.grdMapp01.loadData() ;
          break;   
        
      }
    },
    //============================================
    onMSelect(obj)
    {
        let selectRows = 0;
        if(obj=='grdEntry01')
        {
          if (this._hasValue(this.txtConsignorPK))
          {
              selectRows = this.$refs.grdEntry01.getSelectRowsData().length;
              if (selectRows == 0)
              {
                this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
                return;
              }   
              this.$refs.grdEntry01.getSelectRowsData().forEach(item => {
              let insertRow = {}; 
                insertRow.PK = ""; 
              insertRow.PRIORITY = "";
              insertRow.PARTNER_ID = this.txtConsignorID01;
              insertRow.PARTNER_NAME = this.txtConsignorName01;
              insertRow.LOCATION_ID = item.LOCATION_ID;
              insertRow.STATUS = item.STATUS;
              insertRow.STORAGE_TYPE_NM = item.STORAGE_TYPE_NM;
              insertRow.STRG_ID = item.STRG_ID;
              insertRow.STRG_NAME = item.STRG_NAME;
              insertRow.STORAGE_TYPE = item.STORAGE_TYPE;
              insertRow.FROM_DT = "";
              insertRow.TO_DT = "";
              insertRow.USE_YN = "Y";
              insertRow.TCO_BUSPARTNER_PK = this.txtConsignorPK;  
              insertRow.TLG_WMS_LOCATION_PK = item.PK ;    
              this.$refs.grdMapp01.addRowStruct(insertRow);              
            }); 
            this.$refs.grdEntry01.deleteRows3();
          }  
          else
          {
              this.showNotification("danger", this.$t("pls_select_user_first"), "");
          }
        }

   
    },
    //============================================
    
    onDelete(p_obj)
    {
        let selectRows = 0;
        if(p_obj=='grdMapp01')
        {        
              selectRows = this.$refs.grdMapp01.getSelectRowsData().length;
              if (selectRows == 0)
              {               
                return;
              }   
              this.$refs.grdMapp01.getSelectRowsData().forEach(item => {
                if (!this._hasValue(item.PK))
                {
                  let insertRow = {};                     
                  insertRow.PK = item.TLG_IN_WAREHOUSE_PK ;                 
                  insertRow.CODE = item.CODE;                              
                  insertRow.NAME = item.NAME;                       
                  this.$refs.grdEntry01.addRowStruct(insertRow);  
                }                         
              }); 
              this.$refs.grdMapp01.deleteRows();        
        }
      
    },
    //==================================================
    onUnDelete(p_obj)
    {
        if(p_obj=='grdMapp01')
        {
            this.$refs.grdMapp01.unDeleteRows();
        }
      
    },
    //===============================================
    onSaveMap(p_obj)
    {
        if(p_obj=='grdMapp01')
        {
          this.txtRefresh = 1;
          this.$refs.grdMapp01.saveData();
        }
               
    },  
    //============================================
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);
      if (this.lstCompany.length > 0) {
        this.cboCompany = this.lstCompany[0]["PK"];
      }    
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['CODC0010', 'LGIN0220'],   this.user.TCO_COMPANY_PK  );
      this.lstPartnerType = lstCommoncode[0];
      this.lstStorageType = lstCommoncode[1];
      
      this.lstPartnerType.unshift({ CODE: "", NAME: "All" });  
      
      this.onSearch('grdEntry01');
    }

  }
}
</script>
