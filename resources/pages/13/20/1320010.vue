<template>
  <v-container fluid class="px-1 pt-1" v-resize="onResize">
      <BaseTabs @tabchanged="tabchanged">
        <BaseTab :name="$t('doc_type')">
          <v-row align="center" no-gutters>
            <v-col cols='12' lg='6' class="pl-4">
            </v-col>
            <v-col lg="6" cols="12" class="text-right pr-4">
                <v-row no-gutters>
                    <v-spacer></v-spacer>
                    <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')"  @onclick="onAdd" />

                    <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')"  @onclick="onProcessConfirm('SAVE', onSave)" />

                    <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')"  @onclick="onProcessConfirm('DELETE', onDelete)" />
                </v-row>
            </v-col>
          </v-row>
          <BaseGridView :headertype="1" ref='idGrid' :height="limitHeight" :header="header" :editable="true" ></BaseGridView>
        </BaseTab>

        <BaseTab :name="$t('confirm_code')" :eager="false">
          <BaseGridView :headertype="1" ref='idGrid2' :height="limitHeight" :header="header2" :editable="false" ></BaseGridView>
        </BaseTab>
      </BaseTabs>
  </v-container>
</template>

<script>
  import moment from "moment";

  export default {
    layout: 'default',
    middleware: 'user',

    components: { },

    data: () => ({
      actionProcess: '',

      header: [],
      header2: [],
      confirmCodes:[],

      dso: {
        type: 'grid',
        selpro: 'EA_SEL_1320010_DOC_TYPE',
        updpro: 'EA_UPD_1320010_DOC_TYPE',
        para: null,
        elname: [
          "_rowstatus", "PK", "CODE", "NAME", "LNAME", "FNAME", "USE_YN" , "REMARK", "DUE_DATE"
        ],
        requirecol: ["NAME"]
      }

    }),

    created() {

    },



    computed:
    {
      user: function () {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 220 },
      
    },


    mounted() {
      this.createHeader();
    },

    methods:
    {
      async createHeader() {

        this.confirmCodes = await this._getCommonCode('EA0001', this.user.TCO_COMPANY_PK);

        this.header =
          [
            { title: this.$t("code"), field: "CODE", editable: true, type: "", width: 100, fixed: true },
            { title: this.$t("NAME"), field: "NAME", editable: true, type: "", width: 200, fixed: true },
            { title: this.$t("LNAME"), field: "LNAME", editable: true, type: "", width: 200 },
            { title: this.$t("FNAME"), field: "FNAME", editable: true, type: "", width: 200 },
            { title: this.$t("USE_YN"), field: "USE_YN", editable: true, type: "boolean", width: 100 },
            { title: this.$t("DUE_DATE"), field: "DUE_DATE", editable: true, type: "number", width: 100 },
            { title: this.$t("remark"), field: "REMARK", editable: true, type: "", width: 600 },

          ];

          this.header2 =
          [
            { title: this.$t("code"), field: "CODE", editable: true, type: "", width: 100, fixed: false },
            { title: this.$t("NAME"), field: "NAME", editable: true, type: "", width: 200, fixed: false },
            { title: this.$t("LNAME"), field: "LNAME", editable: true, type: "", width: 200 },
            { title: this.$t("FNAME"), field: "FNAME", editable: true, type: "", width: 200 },

          ];

        //
        setTimeout(() => {
          this.onSearch();
        }, 500);
        
      },

      tabchanged(e){
        if(e == 1) {
          setTimeout(() => {
            this.$refs.idGrid2.setDataSource(this.confirmCodes);
          }, 500);
         
        }
      },

   
      async onSearch() {
        this.$refs.idGrid.onSearch(this.dso);
      },

      async onAdd() {
        let newData = { PK: new Date(), _rowstatus: 'i', USE_YN: "Y" };
        this.$refs.idGrid.onAdd(newData);
      },

      async onSave() {
        this.$refs.idGrid.onSave(this.dso);
      },

      async onDelete() {
        this.$refs.idGrid.onDelete(this.dso);
      },

    }
  }
</script>
